'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ExternalLink, SlidersHorizontal } from 'lucide-react';
import { MediQrIdCard } from '@/components/qr/mediqr-id-card';
import { Input } from '@/components/ui/input';
import { buildEmergencyUrl } from '@/lib/utils';

const DEMO_TRIAGE_TOKEN = '11111111-1111-1111-1111-111111111111';
const DEMO_PASS_ID = 'MQR-204-BLR';
const BLOOD_GROUP_CHOICES = ['O+', 'A+', 'B+', 'AB+', 'O-'] as const;

/**
 * Interactive hero showcase displaying a single flippable, pointer-tilting
 * CR80 MediQR Medical ID card with a live demo customiser.
 * Uses strictly synthetic demo data (N9) and excludes residential address/dependents (N1).
 */
export function InteractiveIdShowcase() {
  const [origin, setOrigin] = useState('');
  const [holderName, setHolderName] = useState('Aarav Sharma');
  const [bloodGroup, setBloodGroup] = useState<(typeof BLOOD_GROUP_CHOICES)[number]>('O+');
  const [showEmergencyContact, setShowEmergencyContact] = useState(true);

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const demoUrl = origin
    ? buildEmergencyUrl(origin, DEMO_TRIAGE_TOKEN)
    : `/emergency/${DEMO_TRIAGE_TOKEN}`;

  return (
    <div className="w-full max-w-[520px] mx-auto rounded-[24px] bg-white/90 backdrop-blur-md border border-[#101F3F]/15 shadow-ceiling p-5 sm:p-6 space-y-5">
      {/* Subtle Mono Stage Header matching reference */}
      <div className="flex items-center justify-between gap-2 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.12em] text-text-body-secondary border-b border-[#101F3F]/10 pb-3">
        <span className="whitespace-nowrap">CR80 // 85.6 &times; 53.98 MM</span>
        <span className="inline-flex items-center gap-1.5 text-accent-action font-semibold whitespace-nowrap">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-action" aria-hidden="true" />
          Interactive Pass
        </span>
      </div>

      {/* Single Two-Sided Interactive MediQR ID Card */}
      <MediQrIdCard
        holderName={holderName}
        passId={DEMO_PASS_ID}
        bloodGroup={bloodGroup}
        emergencyUrl={demoUrl}
        emergencyContactName="Meera Sharma"
        emergencyContactRelation="Mother"
        emergencyContactPhone="+91 98450 43210"
        showEmergencyContact={showEmergencyContact}
      />

      {/* Live Pass Customiser */}
      <div className="rounded-2xl bg-[#F4F9FE] border border-[#101F3F]/10 p-4 space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-[0.1em] text-[#101F3F]">
            <SlidersHorizontal className="h-3.5 w-3.5 text-accent-action" aria-hidden="true" />
            Live Pass Customiser
          </span>
          <Link
            href={`/emergency/${DEMO_TRIAGE_TOKEN}`}
            className="inline-flex min-h-[44px] items-center gap-1 text-xs font-semibold text-accent-action hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-action rounded-md px-1"
          >
            <span>Preview Post-Scan Profile</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
          <div className="sm:col-span-6">
            <Input
              id="hero-demo-name"
              label="Cardholder Name"
              maxLength={40}
              value={holderName}
              onChange={(e) => setHolderName(e.target.value)}
              placeholder="Aarav Sharma"
              className="bg-white"
            />
          </div>

          <div className="sm:col-span-6 space-y-1.5">
            <span className="block text-sm font-medium text-text-primary">Blood Group</span>
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Demo blood group selector">
              {BLOOD_GROUP_CHOICES.map((bg) => {
                const active = bloodGroup === bg;
                return (
                  <button
                    key={bg}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setBloodGroup(bg)}
                    className={`min-h-[44px] min-w-[44px] px-2.5 rounded-xl font-mono text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-action ${
                      active
                        ? 'bg-navy text-white shadow-xs'
                        : 'bg-white text-text-primary border border-[#101F3F]/15 hover:bg-[#E5F3FC]'
                    }`}
                  >
                    {bg}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <label className="flex items-center gap-2.5 min-h-[44px] cursor-pointer select-none text-xs font-medium text-text-primary">
          <input
            type="checkbox"
            checked={showEmergencyContact}
            onChange={(e) => setShowEmergencyContact(e.target.checked)}
            className="h-4 w-4 rounded border-[#101F3F]/30 text-accent-action focus:ring-accent-action"
          />
          <span>Print emergency contact on card back (allergies remain in post-scan profile)</span>
        </label>
      </div>
    </div>
  );
}
