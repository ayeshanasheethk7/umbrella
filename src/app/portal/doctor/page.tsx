import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ShieldAlert, ArrowRight, LogOut } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { DoctorWorkspace } from '@/components/doctor/doctor-workspace';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  getPatientClinicalRecordAction,
  type DetailedPatientRecord,
} from '@/app/portal/doctor/actions';
import { getDoctorAppointmentsAction } from '@/app/portal/doctor/appointment-actions';
import { uuidSchema } from '@/lib/schemas';

export const metadata: Metadata = {
  title: 'Physician Consultation Portal — MediQR',
  description: 'Authoritative clinical records, verification workflows, and appointment management.',
};

export interface DoctorPageProps {
  searchParams?: Promise<{
    patient_token?: string;
    patient_id?: string;
  }>;
}

async function handleDoctorSwitchSignOut() {
  'use server';
  const supabase = createClient();
  await supabase.auth.signOut();
  redirect('/login?next=/portal/doctor');
}

export default async function DoctorPortalPage(props: DoctorPageProps) {
  const supabase = createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (!user || authError) {
    redirect('/login?next=/portal/doctor');
  }

  const { data: account, error: accError } = await supabase
    .from('accounts')
    .select('id, full_name, email, role, doctor_status, specialization, medical_license_number')
    .eq('id', user.id)
    .single();

  if (accError || !account) {
    redirect('/login');
  }

  // DECISIONS D15: Logged-in non-doctor sees explicit "Doctor account required" screen, never a 500
  if (account.role !== 'doctor') {
    return (
      <div className="flex min-h-[calc(100vh-140px)] items-center justify-center px-4 py-12">
        <Card className="w-full max-w-lg text-center space-y-5 shadow-ceiling">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-clinical-pending/12 text-clinical-pending-text">
            <ShieldAlert className="h-7 w-7" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <h1 className="font-display text-2xl font-extrabold tracking-[-0.025em] text-navy">
              Doctor Account Required
            </h1>
            <p className="text-sm text-text-body-secondary leading-relaxed">
              You are currently signed in as a patient (<span className="font-medium text-text-primary">{account.email}</span>).
              Physician clinical workspaces require a verified medical provider account.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link href="/portal/patient" className="flex-1">
              <Button type="button" variant="primary" className="w-full">
                Go to Patient Portal
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
            <form action={handleDoctorSwitchSignOut} className="flex-1">
              <Button type="submit" variant="secondary" className="w-full">
                <LogOut className="mr-2 h-4 w-4" aria-hidden="true" />
                Sign In as Physician
              </Button>
            </form>
          </div>
        </Card>
      </div>
    );
  }

  if (account.doctor_status !== 'approved') {
    redirect('/portal/doctor/pending');
  }

  const params = props.searchParams ? await props.searchParams : {};
  let initialPatient: DetailedPatientRecord | null = null;

  if (params.patient_id) {
    const res = await getPatientClinicalRecordAction(params.patient_id);
    if (res.ok) {
      initialPatient = res.data;
    }
  } else if (params.patient_token) {
    const rawToken = params.patient_token.trim().replace(/^[\{\[\(\"\'\s]+|[\}\]\)\"\'\s]+$/g, '');
    const uuidMatch = rawToken.match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i);
    let candidate = uuidMatch ? uuidMatch[0].toLowerCase() : rawToken.toLowerCase();
    if (!uuidMatch) {
      const hex32Match = rawToken.match(/[0-9a-f]{32}/i);
      if (hex32Match) {
        const h = hex32Match[0].toLowerCase();
        candidate = `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
      }
    }
    const uuidCheck = uuidSchema.safeParse(candidate);
    if (uuidCheck.success) {
      const token = uuidCheck.data;
      // Parameterized strict qr_token lookup (Rule 02 #5, S1/S8)
      const { data: profile } = await supabase
        .from('patient_profiles')
        .select('patient_id')
        .eq('qr_token', token)
        .maybeSingle();

      if (profile) {
        const res = await getPatientClinicalRecordAction(profile.patient_id);
        if (res.ok) {
          initialPatient = res.data;
        }
      }
    }
  }

  const appointmentsRes = await getDoctorAppointmentsAction();
  const initialAppointments = appointmentsRes.ok ? appointmentsRes.data : [];

  return (
    <DoctorWorkspace
      doctorName={account.full_name}
      specialization={account.specialization}
      initialPatient={initialPatient}
      initialAppointments={initialAppointments}
    />
  );
}
