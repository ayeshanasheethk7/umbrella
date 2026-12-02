'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { mapDbError } from '@/lib/errors';
import { verifyApprovedDoctor, type ActionResponse } from './actions';
import {
  createAppointmentSchema,
  updateAppointmentStatusSchema,
  type AppointmentStatusType,
} from '@/lib/schemas';
import type { BloodGroup, AppointmentRow } from '@/lib/supabase/types';

export interface DoctorAppointmentListItem {
  id: string;
  patient_id: string;
  scheduled_at: string;
  status: AppointmentStatusType;
  reason: string;
  clinical_notes: string | null;
  created_at: string;
  patient: {
    fullName: string;
    contactPhone: string;
    patientCode: string;
    age: number;
    bloodGroup: BloodGroup;
  };
}

type PP = { patient_code: string; age: number; blood_group: string };
interface ApptRow extends Omit<DoctorAppointmentListItem, 'patient' | 'status'> {
  status: string;
  accounts: { full_name: string; contact_phone: string; patient_profiles: PP | PP[] | null } | null;
}

const AQ =
  'id,patient_id,scheduled_at,status,reason,clinical_notes,created_at,accounts!appointments_patient_id_fkey(full_name,contact_phone,patient_profiles(patient_code,age,blood_group))';

const fail = (m: string) => ({ ok: false as const, error: m });

export async function getDoctorAppointmentsAction(opt?: {
  status?: AppointmentStatusType;
  patientId?: string;
}): Promise<ActionResponse<DoctorAppointmentListItem[]>> {
  try {
    const auth = await verifyApprovedDoctor();
    if (!auth.ok) return auth;
    let q = createClient().from('appointments').select(AQ).eq('doctor_id', auth.data.user.id);
    if (opt?.status) q = q.eq('status', opt.status);
    if (opt?.patientId) q = q.eq('patient_id', opt.patientId);
    const { data, error } = await q.order('scheduled_at', { ascending: true });
    if (error) return fail(mapDbError(error, 'Unable to load consultations.'));

    return {
      ok: true,
      data: ((data || []) as unknown as ApptRow[]).map((r) => {
        const a = r.accounts;
        const p = Array.isArray(a?.patient_profiles) ? a.patient_profiles[0] : a?.patient_profiles;
        return {
          id: r.id,
          patient_id: r.patient_id,
          scheduled_at: r.scheduled_at,
          status: r.status as AppointmentStatusType,
          reason: r.reason,
          clinical_notes: r.clinical_notes,
          created_at: r.created_at,
          patient: {
            fullName: a?.full_name || 'Unknown Patient',
            contactPhone: a?.contact_phone || '',
            patientCode: p?.patient_code || 'N/A',
            age: p?.age ?? 0,
            bloodGroup: (p?.blood_group || 'Unknown') as BloodGroup,
          },
        };
      }),
    };
  } catch (err) {
    return fail(mapDbError(err, 'Unable to load consultations.'));
  }
}

export async function createAppointmentAction(
  rawData: unknown
): Promise<ActionResponse<AppointmentRow>> {
  try {
    const auth = await verifyApprovedDoctor();
    if (!auth.ok) return auth;
    const p = createAppointmentSchema.safeParse(rawData);
    if (!p.success) return fail(p.error.errors[0]?.message || 'Invalid appointment input.');

    const { patient_id, scheduled_at, reason, clinical_notes } = p.data;
    const { data, error } = await createClient()
      .from('appointments')
      .insert({
        doctor_id: auth.data.user.id,
        patient_id,
        scheduled_at,
        status: 'scheduled',
        reason,
        clinical_notes: clinical_notes || null,
      })
      .select('*')
      .single();

    if (error) return fail(mapDbError(error, 'Unable to schedule consultation.'));
    revalidatePath('/portal/doctor');
    revalidatePath('/portal/patient');
    return { ok: true, data: data as AppointmentRow };
  } catch (err) {
    return fail(mapDbError(err, 'Unable to schedule consultation.'));
  }
}

export async function updateAppointmentStatusAction(
  rawData: unknown
): Promise<ActionResponse<AppointmentRow>> {
  try {
    const auth = await verifyApprovedDoctor();
    if (!auth.ok) return auth;
    const p = updateAppointmentStatusSchema.safeParse(rawData);
    if (!p.success) return fail(p.error.errors[0]?.message || 'Invalid consultation status.');

    const { appointment_id, status, clinical_notes } = p.data;
    const pl: { status: AppointmentStatusType; clinical_notes?: string | null } = { status };
    if (clinical_notes !== undefined) pl.clinical_notes = clinical_notes;

    const { data, error } = await createClient()
      .from('appointments')
      .update(pl)
      .eq('id', appointment_id)
      .eq('doctor_id', auth.data.user.id)
      .select('*')
      .single();

    if (error) return fail(mapDbError(error, 'Unable to update consultation status.'));
    revalidatePath('/portal/doctor');
    revalidatePath('/portal/patient');
    return { ok: true, data: data as AppointmentRow };
  } catch (err) {
    return fail(mapDbError(err, 'Unable to update consultation status.'));
  }
}
