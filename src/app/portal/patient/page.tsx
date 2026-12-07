import React from 'react';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { HeroProfileCard } from '@/components/patient/hero-profile-card';
import { QrStudio } from '@/components/qr/qr-studio';
import { EmergencyContactCard } from '@/components/patient/emergency-contact-card';
import { MedicalOverviewCard } from '@/components/patient/medical-overview-card';
import {
  PatientAppointmentsCard,
  type PatientAppointmentItem,
} from '@/components/patient/patient-appointments-card';
import { BaselineEditor } from '@/components/patient/baseline-editor';
import { DemographicsCard } from '@/components/patient/demographics-card';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertCircle, RefreshCw } from 'lucide-react';
import type {
  AccountRow,
  PatientProfileRow,
  ClinicalRecordRow,
  AppointmentStatus,
  SpouseDependent,
  MedicationItem,
  SurgeryItem,
} from '@/lib/supabase/types';

export const metadata: Metadata = {
  title: 'Patient Medical ID Portal — MediQR',
  description: 'Manage emergency ID credentials, vital medical demographics, and baseline health records.',
};

interface PatientApptQueryRow {
  id: string;
  scheduled_at: string;
  status: string;
  reason: string;
  clinical_notes: string | null;
  accounts: { full_name: string; specialization: string | null } | { full_name: string; specialization: string | null }[] | null;
}

/**
 * Server Component: Entry point for /portal/patient
 * Complies with AGENTS.md N1, N3, N4, N6 & DECISIONS D3, D5, D7, D12
 */
export default async function PatientPortalPage() {
  const supabase = createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (!user || authError) {
    redirect('/login?next=/portal/patient');
  }

  const [accountRes, profileRes, clinicalRes, appointmentsRes] = await Promise.all([
    supabase
      .from('accounts')
      .select('id, email, role, full_name, contact_phone, created_at, updated_at')
      .eq('id', user.id)
      .single(),
    supabase
      .from('patient_profiles')
      .select(
        'patient_id, patient_code, qr_token, age, blood_group, emergency_contact_name, emergency_contact_phone, emergency_contact_relation, spouse_dependents, residential_address, created_at, updated_at'
      )
      .eq('patient_id', user.id)
      .single(),
    supabase
      .from('clinical_records')
      .select(
        'patient_id, medical_conditions, current_medication, previous_surgeries, allergies, is_doctor_verified, last_updated_by_doctor_id, last_appointment_date, last_appointment_summary, created_at, updated_at'
      )
      .eq('patient_id', user.id)
      .single(),
    supabase
      .from('appointments')
      .select(
        'id, scheduled_at, status, reason, clinical_notes, accounts!appointments_doctor_id_fkey(full_name, specialization)'
      )
      .eq('patient_id', user.id)
      .order('scheduled_at', { ascending: false }),
  ]);

  if (accountRes.error || !accountRes.data) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center p-6 bg-canvas">
        <Card className="max-w-md w-full ios-glass-card-critical p-6 text-center">
          <AlertCircle className="mx-auto h-10 w-10 text-clinical-critical mb-3" />
          <h2 className="text-lg font-semibold text-text-primary">Account Profile Unavailable</h2>
          <p className="text-sm text-text-body-secondary mt-1">
            Unable to retrieve your identity profile. Please verify your connection or sign in again.
          </p>
          <div className="mt-5">
            <a href="/login">
              <Button variant="primary">Return to Sign In</Button>
            </a>
          </div>
        </Card>
      </div>
    );
  }

  const account = accountRes.data as AccountRow;

  if (account.role === 'doctor') {
    redirect('/portal/doctor');
  }

  if (profileRes.error || !profileRes.data) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center p-6 bg-canvas">
        <Card className="max-w-md w-full ios-glass-card p-6 text-center">
          <RefreshCw className="mx-auto h-10 w-10 text-clinical-pending-text mb-3 animate-spin" />
          <h2 className="text-lg font-semibold text-text-primary">Profile Initializing</h2>
          <p className="text-sm text-text-body-secondary mt-1">
            Your emergency profile record is being prepared. Please refresh in a moment.
          </p>
          <div className="mt-5">
            <a href="/portal/patient">
              <Button variant="secondary">Refresh Page</Button>
            </a>
          </div>
        </Card>
      </div>
    );
  }

  const profile = profileRes.data as PatientProfileRow;

  const clinical: ClinicalRecordRow = (clinicalRes.data as ClinicalRecordRow) || {
    patient_id: user.id,
    medical_conditions: [],
    current_medication: [],
    previous_surgeries: [],
    allergies: [],
    is_doctor_verified: false,
    last_updated_by_doctor_id: null,
    last_appointment_date: null,
    last_appointment_summary: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  const parsedDependents: SpouseDependent[] = Array.isArray(profile.spouse_dependents)
    ? (profile.spouse_dependents as unknown as SpouseDependent[])
    : [];

  const parsedMedications: MedicationItem[] = Array.isArray(clinical.current_medication)
    ? (clinical.current_medication as unknown as MedicationItem[])
    : [];

  const parsedSurgeries: SurgeryItem[] = Array.isArray(clinical.previous_surgeries)
    ? (clinical.previous_surgeries as unknown as SurgeryItem[])
    : [];

  const parsedAppointments: PatientAppointmentItem[] = (
    (appointmentsRes.data || []) as unknown as PatientApptQueryRow[]
  ).map((row) => {
    const doc = Array.isArray(row.accounts) ? row.accounts[0] : row.accounts;
    return {
      id: row.id,
      scheduled_at: row.scheduled_at,
      status: row.status as AppointmentStatus,
      reason: row.reason,
      clinical_notes: row.clinical_notes,
      doctorName: doc?.full_name || null,
      doctorSpecialization: doc?.specialization || null,
    };
  });

  let verifyingDoctorName: string | null = null;
  if (clinical.is_doctor_verified && clinical.last_updated_by_doctor_id) {
    const { data: doctorAccount } = await supabase
      .from('accounts')
      .select('full_name')
      .eq('id', clinical.last_updated_by_doctor_id)
      .single();

    verifyingDoctorName = doctorAccount?.full_name || null;
  }

  const conditions = clinical.medical_conditions || [];
  const allergies = clinical.allergies || [];

  return (
    <main className="min-h-screen bg-transparent p-6 max-w-7xl mx-auto">
      {/* Balanced 2-Column Asymmetric Bento Grid (16px gap, zero empty voids) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-7 space-y-4">
          <HeroProfileCard
            fullName={account.full_name}
            email={account.email}
            patientCode={profile.patient_code}
            age={profile.age}
            bloodGroup={profile.blood_group}
            isDoctorVerified={clinical.is_doctor_verified}
            allergiesCount={allergies.length}
            medicationsCount={parsedMedications.length}
            conditionsCount={conditions.length}
          />

          <MedicalOverviewCard
            conditions={conditions}
            allergies={allergies}
            medications={parsedMedications}
            surgeries={parsedSurgeries}
            isDoctorVerified={clinical.is_doctor_verified}
            verifyingDoctorName={verifyingDoctorName}
            lastAppointmentDate={clinical.last_appointment_date}
            lastAppointmentSummary={clinical.last_appointment_summary}
            updatedAt={clinical.updated_at}
          />

          <PatientAppointmentsCard appointments={parsedAppointments} />

          {!clinical.is_doctor_verified && (
            <BaselineEditor
              initialConditions={conditions}
              initialAllergies={allergies}
              isDoctorVerified={clinical.is_doctor_verified}
            />
          )}

          <DemographicsCard
            initialFullName={account.full_name}
            initialContactPhone={account.contact_phone}
            initialAge={profile.age}
            initialBloodGroup={profile.blood_group}
            initialEmergencyContactName={profile.emergency_contact_name}
            initialEmergencyContactPhone={profile.emergency_contact_phone}
            initialEmergencyContactRelation={profile.emergency_contact_relation}
            initialResidentialAddress={profile.residential_address}
            initialSpouseDependents={parsedDependents}
          />
        </div>

        <aside className="lg:col-span-5 space-y-4 lg:sticky lg:top-20">
          <QrStudio
            initialQrToken={profile.qr_token}
            patientCode={profile.patient_code}
            patientName={account.full_name}
            bloodGroup={profile.blood_group}
            emergencyContactName={profile.emergency_contact_name}
            emergencyContactPhone={profile.emergency_contact_phone}
            emergencyContactRelation={profile.emergency_contact_relation}
          />

          <EmergencyContactCard
            contactName={profile.emergency_contact_name}
            contactRelation={profile.emergency_contact_relation}
            contactPhone={profile.emergency_contact_phone}
          />
        </aside>
      </div>
    </main>
  );
}
