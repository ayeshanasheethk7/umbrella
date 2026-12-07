'use client';

import React, { useState, useTransition } from 'react';
import { Calendar, FileText, User, AlertTriangle } from 'lucide-react';
import { PatientSearchBar } from './patient-search-bar';
import { PatientSafetyBanner } from './patient-safety-banner';
import { ClinicalRecordEditor } from './clinical-record-editor';
import { AppointmentManager } from './appointment-manager';
import { PatientPreviewTab } from './patient-preview-tab';
import { DoctorKpiStrip } from './doctor-kpi-strip';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import {
  getPatientClinicalRecordAction,
  type PatientSearchResult,
  type DetailedPatientRecord,
} from '@/app/portal/doctor/actions';
import type { DoctorAppointmentListItem } from '@/app/portal/doctor/appointment-actions';
import type { ClinicalRecordRow } from '@/lib/supabase/types';
import { formatDoctorName, cn } from '@/lib/utils';

export type WorkspaceTab = 'records' | 'appointments' | 'preview';

export interface DoctorWorkspaceProps {
  doctorName: string;
  specialization?: string | null;
  initialPatient?: DetailedPatientRecord | null;
  initialAppointments: DoctorAppointmentListItem[];
}

export const DoctorWorkspace: React.FC<DoctorWorkspaceProps> = ({
  doctorName,
  specialization,
  initialPatient = null,
  initialAppointments,
}) => {
  const [activePatient, setActivePatient] = useState<DetailedPatientRecord | null>(initialPatient);
  const [appointments, setAppointments] = useState<DoctorAppointmentListItem[]>(initialAppointments);
  const [tab, setTab] = useState<WorkspaceTab>('records');
  const [isPending, startTransition] = useTransition();
  const [err, setErr] = useState<string | null>(null);
  const [isEditorDirty, setIsEditorDirty] = useState(false);
  const [pendingSwitchId, setPendingSwitchId] = useState<string | null>(null);
  const [confirmClearModal, setConfirmClearModal] = useState(false);

  const loadPatientById = (patientId: string) => {
    setErr(null);
    startTransition(async () => {
      const res = await getPatientClinicalRecordAction(patientId);
      if (res.ok) {
        setActivePatient(res.data);
        setIsEditorDirty(false);
        setTab('records');
      } else {
        setErr(res.error);
      }
    });
  };

  const handleSelectPatient = (p: PatientSearchResult) => {
    if (isEditorDirty && activePatient && activePatient.profile.patient_id !== p.patient_id) {
      setPendingSwitchId(p.patient_id);
      return;
    }
    loadPatientById(p.patient_id);
  };

  const handleRequestClear = () => {
    if (isEditorDirty) {
      setConfirmClearModal(true);
      return;
    }
    setActivePatient(null);
    setIsEditorDirty(false);
  };

  const handleUpdated = (ur: ClinicalRecordRow, verifyingName: string) => {
    if (!activePatient) return;
    setIsEditorDirty(false);
    setActivePatient({
      ...activePatient,
      clinical: ur,
      verifyingDoctorName: verifyingName,
      profile: { ...activePatient.profile, is_doctor_verified: ur.is_doctor_verified },
    });
  };

  const handleAppointmentsSync = (nextList: DoctorAppointmentListItem[]) => {
    setAppointments(nextList);
    if (activePatient) {
      loadPatientById(activePatient.profile.patient_id);
    }
  };

  const scheduledCount = appointments.filter((a) => a.status === 'scheduled').length;
  const completedCount = appointments.filter((a) => a.status === 'completed').length;

  return (
    <div className="min-h-screen bg-transparent pb-16">
      {activePatient && (
        <PatientSafetyBanner
          fullName={activePatient.profile.full_name}
          patientCode={activePatient.profile.patient_code}
          age={activePatient.profile.age}
          bloodGroup={activePatient.profile.blood_group}
          emergencyContactName={activePatient.profile.emergency_contact_name}
          emergencyContactRelation={activePatient.profile.emergency_contact_relation}
          emergencyContactPhone={activePatient.profile.emergency_contact_phone}
          isDoctorVerified={activePatient.clinical.is_doctor_verified}
          verifyingDoctorName={activePatient.verifyingDoctorName}
          verifiedAt={activePatient.clinical.updated_at}
          onClearPatient={handleRequestClear}
        />
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        <div className="relative z-20 flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-[20px] ios-glass-card">
          <div>
            <div className="flex items-center gap-2 text-xs text-text-body-secondary font-medium flex-wrap">
              <span className="font-bold text-accent-action uppercase tracking-wider">
                Clinical Workspace
              </span>
              <span>&bull;</span>
              <span>
                {formatDoctorName(doctorName)}
                {specialization ? ` (${specialization})` : ''}
              </span>
            </div>
            <h1 className="font-display text-2xl font-extrabold tracking-[-0.025em] text-navy mt-1">
              Physician Consultation Portal
            </h1>
          </div>
          <div className="w-full md:max-w-md">
            <PatientSearchBar onSelectPatient={handleSelectPatient} />
          </div>
        </div>

        {err && (
          <div role="alert" className="rounded-2xl ios-glass-card-critical p-4 text-xs text-clinical-critical-text font-medium">
            {err}
          </div>
        )}

        {isPending && (
          <div role="status" className="rounded-xl bg-surface border border-black/10 p-3 text-xs text-text-body-secondary">
            Loading patient clinical chart...
          </div>
        )}

        {activePatient ? (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#101E3C]/[0.08] pb-3">
              <div role="tablist" className="inline-flex min-h-[48px] items-center rounded-full bg-ice/80 backdrop-blur-md border border-[#101E3C]/[0.08] p-1 text-sm font-medium">
                {[
                  { id: 'records' as const, label: 'Clinical Records', icon: <FileText className="h-4 w-4" /> },
                  { id: 'appointments' as const, label: 'Appointments', icon: <Calendar className="h-4 w-4" /> },
                  { id: 'preview' as const, label: 'Emergency Preview', icon: <User className="h-4 w-4" /> },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={tab === t.id}
                    onClick={() => setTab(t.id)}
                    className={cn(
                      'flex items-center gap-2 px-4 py-2 rounded-full transition-all min-h-[44px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-500',
                      tab === t.id ? 'bg-navy text-white font-semibold shadow-xs' : 'text-text-body-secondary hover:text-navy'
                    )}
                  >
                    {t.icon}
                    <span>{t.label}</span>
                  </button>
                ))}
              </div>

              <div className="hidden sm:flex items-center gap-2 text-xs text-text-body-secondary">
                <span className="font-semibold text-text-primary">{activePatient.profile.full_name}</span>
                <span className="font-mono ios-glass-pill px-2.5 py-0.5 font-bold">
                  {activePatient.profile.patient_code}
                </span>
              </div>
            </div>

            {tab === 'records' && (
              <ClinicalRecordEditor
                key={`${activePatient.profile.patient_id}-${activePatient.clinical.updated_at}`}
                patientId={activePatient.profile.patient_id}
                initialRecord={activePatient.clinical}
                onRecordUpdated={handleUpdated}
                onDirtyChange={setIsEditorDirty}
                onReloadRequest={() => loadPatientById(activePatient.profile.patient_id)}
              />
            )}

            {tab === 'appointments' && (
              <AppointmentManager
                appointments={appointments}
                onAppointmentsChange={handleAppointmentsSync}
                activePatient={{
                  id: activePatient.profile.patient_id,
                  fullName: activePatient.profile.full_name,
                  patientCode: activePatient.profile.patient_code,
                }}
              />
            )}

            {tab === 'preview' && <PatientPreviewTab activePatient={activePatient} />}
          </div>
        ) : (
          <div className="space-y-6">
            <DoctorKpiStrip scheduledCount={scheduledCount} completedCount={completedCount} />

            <div className="space-y-3">
              <h2 className="text-base font-bold text-text-primary">Your Consultations</h2>
              <AppointmentManager
                appointments={appointments}
                onAppointmentsChange={handleAppointmentsSync}
                onOpenPatientChart={loadPatientById}
                activePatient={null}
              />
            </div>
          </div>
        )}
      </main>

      <Modal
        isOpen={Boolean(pendingSwitchId) || confirmClearModal}
        onClose={() => {
          setPendingSwitchId(null);
          setConfirmClearModal(false);
        }}
        title="Discard Unsaved Clinical Edits?"
        description="You have modified this patient's clinical chart without saving & verifying."
        isDestructive={true}
        footer={
          <div className="flex items-center justify-end gap-3 w-full">
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setPendingSwitchId(null);
                setConfirmClearModal(false);
              }}
            >
              Keep Editing
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={() => {
                if (pendingSwitchId) {
                  const target = pendingSwitchId;
                  setPendingSwitchId(null);
                  loadPatientById(target);
                } else {
                  setConfirmClearModal(false);
                  setActivePatient(null);
                  setIsEditorDirty(false);
                }
              }}
            >
              Discard Changes
            </Button>
          </div>
        }
      >
        <div className="flex items-start gap-3 text-xs text-text-body-secondary">
          <AlertTriangle className="h-4 w-4 text-clinical-pending-text shrink-0 mt-0.5" aria-hidden="true" />
          <span>Switching patients now will discard your unsaved conditions, allergies, or prescription changes.</span>
        </div>
      </Modal>
    </div>
  );
};
