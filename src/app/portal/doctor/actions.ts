'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { mapDbError } from '@/lib/errors';
import {
  classifySearchQuery,
  mapRow,
  type PatientSearchResult,
  type SearchRow,
} from '@/lib/doctor-search';
import { uuidSchema, doctorClinicalRecordUpdateSchema } from '@/lib/schemas';
import type { AccountRow, ClinicalRecordRow, Json } from '@/lib/supabase/types';

export type { PatientSearchResult, SearchRow };

export type ActionResponse<T = unknown> =
  | { ok: true; data: T }
  | { ok: false; error: string; conflict?: boolean };

type DocAuth =
  | { ok: true; data: { user: { id: string; email?: string }; account: AccountRow } }
  | { ok: false; error: string; code?: 'UNAUTHORIZED' | 'FORBIDDEN' | 'PENDING' };

const fail = (m: string, code?: 'UNAUTHORIZED' | 'FORBIDDEN' | 'PENDING') => ({
  ok: false as const,
  error: m,
  code,
});

export async function verifyApprovedDoctor(): Promise<DocAuth> {
  const supabase = createClient();
  const {
    data: { user },
    error: authErr,
  } = await supabase.auth.getUser();
  if (!user || authErr) return fail('Unauthorized. Please sign in again.', 'UNAUTHORIZED');
  const { data: acc } = await supabase.from('accounts').select('*').eq('id', user.id).single();
  if (!acc || acc.role !== 'doctor') return fail('Doctor credentials required.', 'FORBIDDEN');
  if (acc.doctor_status !== 'approved') {
    return fail(
      acc.doctor_status === 'pending' ? 'Account pending verification.' : 'Account access declined.',
      'PENDING'
    );
  }
  return { ok: true, data: { user: { id: user.id, email: user.email }, account: acc as AccountRow } };
}

const SF =
  'patient_id,patient_code,qr_token,age,blood_group,emergency_contact_name,emergency_contact_phone,emergency_contact_relation,accounts!inner(id,full_name,contact_phone),clinical_records(is_doctor_verified)';

export async function searchPatientsAction(
  rawQuery: string
): Promise<ActionResponse<PatientSearchResult[]>> {
  try {
    const auth = await verifyApprovedDoctor();
    if (!auth.ok) return auth;
    if ((rawQuery || '').trim().length > 100) return fail('Query exceeds 100 characters.');
    const cls = classifySearchQuery(rawQuery);
    if (cls.type === 'invalid') return { ok: true, data: [] };

    const supabase = createClient();
    const qp = () => supabase.from('patient_profiles').select(SF);

    if (cls.type === 'patient_code') {
      const res = await qp().ilike('patient_code', cls.sanitized).limit(20);
      if (res.error) return fail(mapDbError(res.error, 'Patient lookup failed.'));
      return { ok: true, data: ((res.data || []) as unknown as SearchRow[]).map(mapRow) };
    }

    if (cls.type === 'qr_token') {
      const res = await qp().eq('qr_token', cls.sanitized).limit(20);
      if (res.error) return fail(mapDbError(res.error, 'QR token lookup failed.'));
      return { ok: true, data: ((res.data || []) as unknown as SearchRow[]).map(mapRow) };
    }

    if (cls.type === 'phone') {
      const { data: matchedIds, error: rpcErr } = await supabase.rpc(
        'search_patients_by_phone_digits',
        { p_digits: cls.sanitized }
      );

      if (!rpcErr && Array.isArray(matchedIds)) {
        const ids = matchedIds.map((item) => item.patient_id).filter(Boolean);
        if (ids.length === 0) return { ok: true, data: [] };
        const res = await qp().in('patient_id', ids).limit(20);
        if (res.error) return fail(mapDbError(res.error, 'Phone lookup failed.'));
        return { ok: true, data: ((res.data || []) as unknown as SearchRow[]).map(mapRow) };
      }

      const [acc, em] = await Promise.all([
        qp().ilike('accounts.contact_phone', `%${cls.sanitized}%`).limit(20),
        qp().ilike('emergency_contact_phone', `%${cls.sanitized}%`).limit(20),
      ]);
      if (acc.error) return fail(mapDbError(acc.error, 'Phone search failed.'));
      if (em.error) return fail(mapDbError(em.error, 'Phone search failed.'));
      const m = new Map<string, PatientSearchResult>();
      ([...(acc.data || []), ...(em.data || [])] as unknown as SearchRow[]).forEach((r) =>
        m.set(r.patient_id, mapRow(r))
      );
      return { ok: true, data: Array.from(m.values()).slice(0, 20) };
    }

    const res = await qp().ilike('accounts.full_name', `%${cls.sanitized}%`).limit(20);
    if (res.error) return fail(mapDbError(res.error, 'Patient name search failed.'));
    return { ok: true, data: ((res.data || []) as unknown as SearchRow[]).map(mapRow) };
  } catch (err) {
    return fail(mapDbError(err, 'Patient search failed. Please try again.'));
  }
}

export interface DetailedPatientRecord {
  profile: PatientSearchResult;
  clinical: ClinicalRecordRow;
  verifyingDoctorName: string | null;
}

export async function getPatientClinicalRecordAction(
  patientId: string
): Promise<ActionResponse<DetailedPatientRecord>> {
  try {
    const auth = await verifyApprovedDoctor();
    if (!auth.ok) return auth;

    const idCheck = uuidSchema.safeParse(patientId);
    if (!idCheck.success) return fail('Invalid patient identifier.');

    const supabase = createClient();
    const [p, c] = await Promise.all([
      supabase.from('patient_profiles').select(SF).eq('patient_id', idCheck.data).single(),
      supabase.from('clinical_records').select('*').eq('patient_id', idCheck.data).single(),
    ]);

    if (p.error || !p.data) return fail('Patient not found.');
    if (c.error || !c.data) return fail('Clinical record not found.');

    const clinical = c.data as ClinicalRecordRow;
    let verifyingDoctorName: string | null = null;
    if (clinical.is_doctor_verified && clinical.last_updated_by_doctor_id) {
      const { data: doc } = await supabase
        .from('accounts')
        .select('full_name')
        .eq('id', clinical.last_updated_by_doctor_id)
        .maybeSingle();
      verifyingDoctorName = doc?.full_name || null;
    }

    return {
      ok: true,
      data: {
        profile: mapRow(p.data as unknown as SearchRow),
        clinical,
        verifyingDoctorName,
      },
    };
  } catch (err) {
    return fail(mapDbError(err, 'Unable to load patient clinical record.'));
  }
}

export async function updateClinicalRecordAction(
  rawData: unknown
): Promise<ActionResponse<{ record: ClinicalRecordRow; verifyingDoctorName: string }>> {
  try {
    const auth = await verifyApprovedDoctor();
    if (!auth.ok) return auth;
    const p = doctorClinicalRecordUpdateSchema.safeParse(rawData);
    if (!p.success) return fail(p.error.errors[0]?.message || 'Invalid clinical update.');

    const {
      patient_id: pid,
      expectedUpdatedAt,
      medical_conditions: mc,
      current_medication: cm,
      previous_surgeries: ps,
      allergies: al,
    } = p.data;

    const sb = createClient();
    const { data, error } = await sb
      .from('clinical_records')
      .update({
        medical_conditions: mc,
        current_medication: cm as unknown as Json,
        previous_surgeries: ps as unknown as Json,
        allergies: al,
      })
      .eq('patient_id', pid)
      .eq('updated_at', expectedUpdatedAt)
      .select('*')
      .maybeSingle();

    if (error) return fail(mapDbError(error, 'Failed to save clinical record.'));

    if (!data) {
      const { data: ex } = await sb
        .from('clinical_records')
        .select('updated_at')
        .eq('patient_id', pid)
        .maybeSingle();
      if (ex && ex.updated_at !== expectedUpdatedAt) {
        return {
          ok: false,
          conflict: true,
          error: 'This clinical record was updated in another session. Reload the latest version before saving.',
        };
      }
      return fail('Clinical record not found.');
    }

    revalidatePath('/portal/doctor');
    revalidatePath('/portal/patient');

    return {
      ok: true,
      data: {
        record: data as ClinicalRecordRow,
        verifyingDoctorName: auth.data.account.full_name,
      },
    };
  } catch (err) {
    return fail(mapDbError(err, 'Clinical update failed. Please try again.'));
  }
}
