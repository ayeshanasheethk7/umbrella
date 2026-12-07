'use client';

import React, { useState } from 'react';
import { CreditCard } from 'lucide-react';
import { MediQrIdCard } from '@/components/qr/mediqr-id-card';
import type { BloodGroup } from '@/lib/supabase/types';

export interface CardPreviewProps {
  patientCode: string;
  patientName: string;
  bloodGroup: BloodGroup;
  emergencyUrl: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  emergencyContactRelation?: string;
  className?: string;
}

/**
 * Interactive CR80 card preview matching ISO/IEC 7810 ID-1 standard (85.60 x 53.98 mm)
 * Bound to the authenticated patient's live profile and revocable emergency URL.
 * Implements Invariant N1: zero residential address or dependent family data display.
 */
export const CardPreview: React.FC<CardPreviewProps> = ({
  patientCode,
  patientName,
  bloodGroup,
  emergencyUrl,
  emergencyContactName = '',
  emergencyContactPhone = '',
  emergencyContactRelation = '',
  className = '',
}) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [showEmergencyContact, setShowEmergencyContact] = useState(true);

  const hasContactData = Boolean(
    emergencyContactName.trim() || emergencyContactPhone.trim()
  );

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-text-body-secondary">
          <CreditCard className="h-4 w-4 text-accent-action" aria-hidden="true" />
          <span>Physical ID Card Preview (CR80)</span>
        </div>

        <div
          className="inline-flex rounded-full ios-glass-dock p-1"
          role="tablist"
          aria-label="Physical card side switcher"
        >
          <button
            type="button"
            role="tab"
            aria-selected={!isFlipped}
            onClick={() => setIsFlipped(false)}
            className={`min-h-[44px] px-3.5 py-1.5 text-xs font-semibold rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-action ${
              !isFlipped
                ? 'bg-navy text-white shadow-xs font-bold'
                : 'text-text-body-secondary hover:text-text-primary'
            }`}
          >
            Front Side
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isFlipped}
            onClick={() => setIsFlipped(true)}
            className={`min-h-[44px] px-3.5 py-1.5 text-xs font-semibold rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-action ${
              isFlipped
                ? 'bg-navy text-white shadow-xs font-bold'
                : 'text-text-body-secondary hover:text-text-primary'
            }`}
          >
            Back Side
          </button>
        </div>
      </div>

      <MediQrIdCard
        holderName={patientName || 'Medical ID Holder'}
        passId={patientCode}
        bloodGroup={bloodGroup}
        emergencyUrl={emergencyUrl}
        emergencyContactName={emergencyContactName}
        emergencyContactRelation={emergencyContactRelation}
        emergencyContactPhone={emergencyContactPhone}
        showEmergencyContact={showEmergencyContact}
        isFlipped={isFlipped}
        onFlipChange={setIsFlipped}
      />

      {hasContactData && (
        <label className="flex items-center justify-center gap-2 min-h-[44px] cursor-pointer select-none text-xs font-medium text-text-body-secondary">
          <input
            type="checkbox"
            checked={showEmergencyContact}
            onChange={(e) => setShowEmergencyContact(e.target.checked)}
            className="h-4 w-4 rounded border-[#101F3F]/30 text-accent-action focus:ring-accent-action"
          />
          <span>Print emergency contact on card back</span>
        </label>
      )}
    </div>
  );
};
