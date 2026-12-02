'use client';

import React, { useState, useTransition } from 'react';
import { Calendar, Clock, CheckCircle2, XCircle, Plus, Check, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  updateAppointmentStatusAction,
  type DoctorAppointmentListItem,
} from '@/app/portal/doctor/appointment-actions';
import { ScheduleAppointmentModal } from './schedule-appointment-modal';
import { AppointmentModals } from './complete-appointment-modal';
import type { AppointmentRow } from '@/lib/supabase/types';
import { cn } from '@/lib/utils';

export interface AppointmentManagerProps {
  appointments: DoctorAppointmentListItem[];
  activePatient?: { id: string; fullName: string; patientCode: string } | null;
  onAppointmentsChange?: (next: DoctorAppointmentListItem[]) => void;
  onOpenPatientChart?: (patientId: string) => void;
}

export const AppointmentManager: React.FC<AppointmentManagerProps> = ({
  appointments,
  activePatient,
  onAppointmentsChange,
  onOpenPatientChart,
}) => {
  const [filter, setFilter] = useState<'upcoming' | 'completed' | 'all'>('upcoming');
  const [scope, setScope] = useState<'patient' | 'all'>('all');
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);
  const [completingAppt, setCompletingAppt] = useState<DoctorAppointmentListItem | null>(null);
  const [cancellingAppt, setCancellingAppt] = useState<DoctorAppointmentListItem | null>(null);
  const [isPending, startTransition] = useTransition();
  const [err, setErr] = useState<string | null>(null);

  const dateFmt = new Intl.DateTimeFormat(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
  const timeFmt = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' });
  const monthFmt = new Intl.DateTimeFormat(undefined, { month: 'short' });

  const filtered = appointments.filter((a) => {
    if (activePatient && scope === 'patient' && a.patient_id !== activePatient.id) return false;
    if (filter === 'upcoming') return a.status === 'scheduled';
    if (filter === 'completed') return a.status === 'completed';
    return true;
  });

  const handleCompleteSubmit = (notes: string) => {
    if (!completingAppt) return;
    setErr(null);
    startTransition(async () => {
      const res = await updateAppointmentStatusAction({
        appointment_id: completingAppt.id,
        status: 'completed',
        clinical_notes: notes.trim() || undefined,
      });
      if (res.ok) {
        onAppointmentsChange?.(
          appointments.map((item) =>
            item.id === completingAppt.id
              ? { ...item, status: 'completed' as const, clinical_notes: notes.trim() || item.clinical_notes }
              : item
          )
        );
        setCompletingAppt(null);
      } else {
        setErr(res.error);
      }
    });
  };

  const handleConfirmCancel = () => {
    if (!cancellingAppt) return;
    setErr(null);
    startTransition(async () => {
      const res = await updateAppointmentStatusAction({ appointment_id: cancellingAppt.id, status: 'cancelled' });
      if (res.ok) {
        onAppointmentsChange?.(appointments.map((item) => (item.id === cancellingAppt.id ? { ...item, status: 'cancelled' as const } : item)));
        setCancellingAppt(null);
      } else {
        setErr(res.error);
      }
    });
  };

  const handleCreated = (newAppt: AppointmentRow) => {
    const newItem: DoctorAppointmentListItem = {
      id: newAppt.id,
      patient_id: newAppt.patient_id,
      scheduled_at: newAppt.scheduled_at,
      status: newAppt.status,
      reason: newAppt.reason,
      clinical_notes: newAppt.clinical_notes,
      created_at: newAppt.created_at,
      patient: {
        fullName: activePatient?.fullName || 'Active Patient',
        contactPhone: '',
        patientCode: activePatient?.patientCode || 'N/A',
        age: 0,
        bloodGroup: 'Unknown',
      },
    };
    onAppointmentsChange?.([newItem, ...appointments]);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 flex-wrap">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex min-h-[48px] items-center rounded-xl bg-black/5 p-1 text-sm font-medium">
            {(['upcoming', 'completed', 'all'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={cn(
                  'flex items-center px-3.5 py-2 rounded-lg transition-colors min-h-[44px] capitalize focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-action',
                  filter === tab ? 'bg-surface text-text-primary font-semibold shadow-xs' : 'text-text-body-secondary hover:text-text-primary'
                )}
              >
                {tab === 'all' ? 'All Visits' : tab}
              </button>
            ))}
          </div>

          {activePatient && (
            <div className="inline-flex min-h-[48px] items-center rounded-xl bg-black/5 p-1 text-xs font-medium">
              {(['patient', 'all'] as const).map((sc) => (
                <button
                  key={sc}
                  type="button"
                  onClick={() => setScope(sc)}
                  className={cn(
                    'px-3 py-2 rounded-lg min-h-[44px] transition-colors',
                    scope === sc ? 'bg-surface text-text-primary font-semibold shadow-xs' : 'text-text-body-secondary'
                  )}
                >
                  {sc === 'patient' ? 'This Patient' : 'All Patients'}
                </button>
              ))}
            </div>
          )}
        </div>

        {activePatient && (
          <Button type="button" variant="primary" size="default" onClick={() => setIsScheduleOpen(true)} className="min-h-[44px]">
            <Plus className="mr-1.5 h-4 w-4" aria-hidden="true" /> Book for {activePatient.fullName.split(' ')[0]}
          </Button>
        )}
      </div>

      {err && (
        <div role="alert" className="rounded-xl border border-clinical-critical/30 bg-clinical-critical/10 p-3 text-xs text-clinical-critical-text font-medium">
          {err}
        </div>
      )}

      <div className="space-y-3">
        {filtered.length === 0 ? (
          <Card className="text-center py-12">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-black/5 text-text-secondary mb-3">
              <Calendar className="h-6 w-6" aria-hidden="true" />
            </div>
            <p className="text-sm font-semibold text-text-primary">No appointments found</p>
            <p className="text-xs text-text-body-secondary mt-1">No consultations match this filter.</p>
          </Card>
        ) : (
          filtered.map((appt) => {
            const d = new Date(appt.scheduled_at);
            return (
              <Card key={appt.id} className="p-4 sm:p-5">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-2xl ios-glass-pill text-text-primary">
                      <span className="text-[10px] uppercase font-bold text-text-body-secondary">{monthFmt.format(d)}</span>
                      <span className="text-base font-extrabold leading-none">{d.getDate()}</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-base font-bold text-text-primary">{appt.patient.fullName}</span>
                        <span className="font-mono text-xs px-2.5 py-0.5 rounded-full ios-glass-pill text-text-body-secondary font-bold">
                          {appt.patient.patientCode}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-text-body-secondary mt-1">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{dateFmt.format(d)} at {timeFmt.format(d)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center flex-wrap gap-2">
                    {appt.status === 'completed' && <Badge variant="verified" icon={<CheckCircle2 className="h-3.5 w-3.5" />}>Completed</Badge>}
                    {appt.status === 'scheduled' && <Badge variant="pending" icon={<Clock className="h-3.5 w-3.5" />}>Scheduled</Badge>}
                    {appt.status === 'cancelled' && <Badge variant="critical" icon={<XCircle className="h-3.5 w-3.5" />}>Cancelled</Badge>}

                    {onOpenPatientChart && (
                      <Button type="button" variant="secondary" size="sm" onClick={() => onOpenPatientChart(appt.patient_id)} className="min-h-[44px]">
                        <span>Open Chart</span>
                        <ArrowUpRight className="ml-1 h-3.5 w-3.5" aria-hidden="true" />
                      </Button>
                    )}

                    {appt.status === 'scheduled' && (
                      <div className="flex items-center gap-2">
                        <Button type="button" variant="secondary" size="sm" disabled={isPending} onClick={() => setCompletingAppt(appt)} className="min-h-[44px]">
                          <Check className="mr-1 h-3.5 w-3.5" aria-hidden="true" /> Complete Visit
                        </Button>
                        <Button type="button" variant="ghost" size="sm" disabled={isPending} onClick={() => setCancellingAppt(appt)} className="min-h-[44px] text-clinical-critical-text hover:bg-clinical-critical/10">
                          Cancel
                        </Button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-3.5 pt-3 border-t border-black/5 text-xs space-y-1">
                  <p className="text-text-primary font-medium"><span className="text-text-body-secondary font-normal">Reason:</span> {appt.reason}</p>
                  {appt.clinical_notes && <p className="text-text-body-secondary"><span className="font-medium text-text-primary">Clinical Notes:</span> {appt.clinical_notes}</p>}
                </div>
              </Card>
            );
          })
        )}
      </div>

      {activePatient && (
        <ScheduleAppointmentModal
          isOpen={isScheduleOpen}
          onClose={() => setIsScheduleOpen(false)}
          patientId={activePatient.id}
          patientName={activePatient.fullName}
          patientCode={activePatient.patientCode}
          onAppointmentCreated={handleCreated}
        />
      )}

      <AppointmentModals
        completingAppt={completingAppt}
        cancellingAppt={cancellingAppt}
        isPending={isPending}
        onCloseComplete={() => setCompletingAppt(null)}
        onSubmitComplete={handleCompleteSubmit}
        onCloseCancel={() => setCancellingAppt(null)}
        onConfirmCancel={handleConfirmCancel}
      />
    </div>
  );
};
