'use client';

import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { Modal } from '@/components/ui/modal';
import { Button } from '@/components/ui/button';
import type { DoctorAppointmentListItem } from '@/app/portal/doctor/appointment-actions';

interface AppointmentModalsProps {
  completingAppt: DoctorAppointmentListItem | null;
  cancellingAppt: DoctorAppointmentListItem | null;
  isPending: boolean;
  onCloseComplete: () => void;
  onSubmitComplete: (notes: string) => void;
  onCloseCancel: () => void;
  onConfirmCancel: () => void;
}

export function AppointmentModals({
  completingAppt,
  cancellingAppt,
  isPending,
  onCloseComplete,
  onSubmitComplete,
  onCloseCancel,
  onConfirmCancel,
}: AppointmentModalsProps) {
  const [notes, setNotes] = useState(completingAppt?.clinical_notes || '');

  React.useEffect(() => {
    setNotes(completingAppt?.clinical_notes || '');
  }, [completingAppt]);

  return (
    <>
      <Modal
        isOpen={Boolean(completingAppt)}
        onClose={onCloseComplete}
        title="Complete Clinical Consultation"
        description="Record final consultation summary notes. Completing updates the patient's last visit summary (D8)."
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmitComplete(notes);
          }}
          className="space-y-4"
        >
          <div className="rounded-2xl bg-canvas border border-black/10 p-3.5 text-xs">
            <span className="font-semibold text-text-primary">Patient: {completingAppt?.patient.fullName}</span>
            <p className="text-text-body-secondary mt-0.5">Reason: {completingAppt?.reason}</p>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="completion-notes" className="block text-xs font-semibold text-text-primary">
              Clinical Summary &amp; Instructions
            </label>
            <textarea
              id="completion-notes"
              rows={4}
              maxLength={1000}
              required
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Clinical findings, instructions, and follow-up plan..."
              className="w-full rounded-xl ios-glass-input p-3 text-base text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-action resize-none"
            />
          </div>
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-black/5">
            <Button type="button" variant="secondary" size="default" disabled={isPending} onClick={onCloseComplete} className="min-h-[44px]">
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="default" isLoading={isPending} className="min-h-[44px]">
              <Check className="mr-1.5 h-4 w-4" aria-hidden="true" /> Complete Consultation
            </Button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={Boolean(cancellingAppt)}
        onClose={() => !isPending && onCloseCancel()}
        title="Cancel Scheduled Consultation?"
        description={`Cancel the visit for ${cancellingAppt?.patient.fullName || 'this patient'}?`}
        isDestructive={true}
        footer={
          <div className="flex items-center justify-end gap-3 w-full">
            <Button type="button" variant="secondary" disabled={isPending} onClick={onCloseCancel}>
              Keep Visit
            </Button>
            <Button type="button" variant="destructive" isLoading={isPending} onClick={onConfirmCancel}>
              Cancel Consultation
            </Button>
          </div>
        }
      >
        <p className="text-xs text-text-body-secondary">
          This marks the consultation as cancelled for both you and the patient.
        </p>
      </Modal>
    </>
  );
}
