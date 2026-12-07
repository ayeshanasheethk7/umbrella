'use client';

import React from 'react';
import { Calendar, Clock, CheckCircle2, XCircle, Stethoscope } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatDoctorName } from '@/lib/utils';
import type { AppointmentStatus } from '@/lib/supabase/types';

export interface PatientAppointmentItem {
  id: string;
  scheduled_at: string;
  status: AppointmentStatus;
  reason: string;
  clinical_notes: string | null;
  doctorName: string | null;
  doctorSpecialization: string | null;
}

export interface PatientAppointmentsCardProps {
  appointments: PatientAppointmentItem[];
}

export const PatientAppointmentsCard: React.FC<PatientAppointmentsCardProps> = ({
  appointments,
}) => {
  const dateFormatter = new Intl.DateTimeFormat(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  const timeFormatter = new Intl.DateTimeFormat(undefined, {
    hour: 'numeric',
    minute: '2-digit',
  });

  return (
    <Card className="p-6 space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-black/5">
        <div className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-accent-action" aria-hidden="true" />
          <div>
            <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-navy">
              Physician Consultations
            </h2>
            <p className="text-xs text-text-body-secondary">
              Upcoming visits and completed clinical consultation summaries.
            </p>
          </div>
        </div>
        <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-full ios-glass-pill text-text-body-secondary">
          {appointments.length}
        </span>
      </div>

      {appointments.length === 0 ? (
        <div className="rounded-2xl bg-canvas border border-black/5 p-6 text-center space-y-1.5">
          <Calendar className="mx-auto h-6 w-6 text-text-secondary" aria-hidden="true" />
          <p className="text-sm font-semibold text-text-primary">No consultations scheduled</p>
          <p className="text-xs text-text-body-secondary">
            Visits scheduled by your verifying physician will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {appointments.map((appt) => {
            const dt = new Date(appt.scheduled_at);
            return (
              <div
                key={appt.id}
                className="rounded-2xl bg-canvas border border-black/10 p-4 space-y-2.5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2 text-sm font-semibold text-text-primary">
                      <Stethoscope className="h-4 w-4 text-accent-action shrink-0" aria-hidden="true" />
                      <span>{formatDoctorName(appt.doctorName)}</span>
                      {appt.doctorSpecialization && (
                        <span className="text-xs font-normal text-text-body-secondary">
                          ({appt.doctorSpecialization})
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-text-body-secondary">
                      <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        {dateFormatter.format(dt)} at {timeFormatter.format(dt)}
                      </span>
                    </div>
                  </div>

                  {appt.status === 'completed' && (
                    <Badge variant="verified" icon={<CheckCircle2 className="h-3.5 w-3.5" />}>
                      Completed
                    </Badge>
                  )}
                  {appt.status === 'scheduled' && (
                    <Badge variant="pending" icon={<Clock className="h-3.5 w-3.5" />}>
                      Scheduled
                    </Badge>
                  )}
                  {appt.status === 'cancelled' && (
                    <Badge variant="critical" icon={<XCircle className="h-3.5 w-3.5" />}>
                      Cancelled
                    </Badge>
                  )}
                </div>

                <div className="pt-2 border-t border-black/5 text-xs space-y-1">
                  <p className="text-text-primary font-medium">
                    <span className="text-text-body-secondary font-normal">Reason: </span>
                    {appt.reason}
                  </p>
                  {appt.clinical_notes && (
                    <p className="text-text-body-secondary">
                      <span className="font-medium text-text-primary">Notes: </span>
                      {appt.clinical_notes}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
};
