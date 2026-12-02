'use client';

import React from 'react';
import { ExternalLink } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { BloodGroupPill, Badge, AllergyAlert } from '@/components/ui/badge';
import type { DetailedPatientRecord } from '@/app/portal/doctor/actions';
import { formatPhone, formatDoctorName } from '@/lib/utils';

export function PatientPreviewTab({ activePatient }: { activePatient: DetailedPatientRecord }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card className="space-y-4">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Public Triage ID Projection</CardTitle>
            <BloodGroupPill bloodGroup={activePatient.profile.blood_group} />
          </div>
          <CardDescription className="text-xs">
            Roadside first-responder emergency view projection (N1 compliant).
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <AllergyAlert allergies={activePatient.clinical.allergies} />
          <div className="rounded-xl border border-black/10 bg-canvas p-4 text-xs space-y-2">
            <div className="flex justify-between">
              <span className="text-text-body-secondary">Patient Code</span>
              <span className="font-mono font-bold">{activePatient.profile.patient_code}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-body-secondary">Age</span>
              <span className="font-semibold">{activePatient.profile.age} yrs</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-body-secondary">ICE Contact</span>
              <span className="font-semibold">
                {activePatient.profile.emergency_contact_name} ({activePatient.profile.emergency_contact_relation})
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-body-secondary">ICE Phone</span>
              <span>{formatPhone(activePatient.profile.emergency_contact_phone)}</span>
            </div>
          </div>
          <div className="pt-2">
            <a
              href={`/emergency/${activePatient.profile.qr_token}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-action hover:underline min-h-[44px]"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>Preview Zero-Login Public Page</span>
            </a>
          </div>
        </CardContent>
      </Card>

      <Card className="space-y-4">
        <CardHeader>
          <CardTitle className="text-lg">Clinical Audit &amp; Governance</CardTitle>
          <CardDescription className="text-xs">
            Verification status and trigger-enforced clinical authority.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 text-xs">
          <div className="p-4 rounded-xl bg-canvas border border-black/10 space-y-2.5">
            <div className="flex justify-between items-center">
              <span className="text-text-body-secondary">Verification Status</span>
              {activePatient.clinical.is_doctor_verified ? (
                <Badge variant="verified">Doctor Verified</Badge>
              ) : (
                <Badge variant="pending">Self-Reported</Badge>
              )}
            </div>
            <div className="flex justify-between">
              <span className="text-text-body-secondary">Last Verified By</span>
              <span className="font-semibold text-text-primary">
                {activePatient.clinical.is_doctor_verified
                  ? formatDoctorName(activePatient.verifyingDoctorName)
                  : 'Pending Review'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-body-secondary">Last Consultation Date</span>
              <span>
                {activePatient.clinical.last_appointment_date
                  ? new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(
                      new Date(activePatient.clinical.last_appointment_date)
                    )
                  : 'None'}
              </span>
            </div>
            {activePatient.clinical.last_appointment_summary && (
              <div className="pt-2 border-t border-black/5">
                <span className="text-text-body-secondary font-medium">Last Visit Summary:</span>
                <p className="mt-1 text-text-primary italic">
                  &ldquo;{activePatient.clinical.last_appointment_summary}&rdquo;
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
