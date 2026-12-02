import React from 'react';
import { Stethoscope, CheckCircle2, Clock } from 'lucide-react';
import { Card } from '@/components/ui/card';

export function DoctorKpiStrip({
  scheduledCount,
  completedCount,
}: {
  scheduledCount: number;
  completedCount: number;
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <Card className="p-5 flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-text-body-secondary">
            Upcoming Consults
          </span>
          <p className="text-2xl font-bold text-text-primary mt-1">{scheduledCount}</p>
        </div>
        <div className="h-10 w-10 rounded-xl bg-clinical-pending/12 text-clinical-pending-text flex items-center justify-center">
          <Clock className="h-5 w-5" aria-hidden="true" />
        </div>
      </Card>
      <Card className="p-5 flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-text-body-secondary">
            Completed Visits
          </span>
          <p className="text-2xl font-bold text-text-primary mt-1">{completedCount}</p>
        </div>
        <div className="h-10 w-10 rounded-xl bg-clinical-verified/12 text-clinical-verified-text flex items-center justify-center">
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
        </div>
      </Card>
      <Card className="p-5 flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-text-body-secondary">
            Active Patient Chart
          </span>
          <p className="text-sm font-semibold text-text-body-secondary mt-1">
            Search above or open a visit below
          </p>
        </div>
        <div className="h-10 w-10 rounded-xl bg-accent-action/10 text-accent-action flex items-center justify-center">
          <Stethoscope className="h-5 w-5" aria-hidden="true" />
        </div>
      </Card>
    </div>
  );
}
