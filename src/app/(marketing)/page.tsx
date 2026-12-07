'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  QrCode,
  ArrowRight,
  Search,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { HowItWorks } from '@/components/home/how-it-works';
import { PortalSurfaces } from '@/components/home/portal-surfaces';
import { SafetyHighlights } from '@/components/home/safety-highlights';

export default function HomePage() {
  const router = useRouter();
  const [tokenInput, setTokenInput] = useState('');
  const [tokenError, setTokenError] = useState('');

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = tokenInput.trim();
    if (!trimmed) {
      setTokenError('Please enter a QR token UUID or scan a MediQR code.');
      return;
    }

    if (/^(?:UMB|MQR)-[A-Z0-9]+/i.test(trimmed)) {
      setTokenError(
        'Patient codes (MQR-... / UMB-...) are restricted to licensed physicians in the Doctor Portal. Roadside lookup requires the QR token UUID.'
      );
      return;
    }

    const uuidMatch = trimmed.match(
      /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i
    );
    if (uuidMatch) {
      router.push(`/emergency/${uuidMatch[0].toLowerCase()}`);
      return;
    }

    const hex32Match = trimmed.match(/[0-9a-f]{32}/i);
    if (hex32Match) {
      const h = hex32Match[0].toLowerCase();
      const formatted = `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
      router.push(`/emergency/${formatted}`);
      return;
    }

    setTokenError('Please enter a valid 36-character QR token UUID or paste a MediQR triage URL.');
  };

  return (
    <div className="flex flex-col items-center">
      {/* Editorial Split Hero */}
      <section className="w-full max-w-6xl px-4 sm:px-6 pt-12 pb-20 md:pt-20 md:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/95 border border-[#101F3F]/15 px-4 py-1.5 font-mono text-[11px] font-semibold tracking-[0.06em] uppercase text-[#101F3F] shadow-xs">
              <span className="h-2 w-2 rounded-full bg-accent-action" aria-hidden="true" />
              <span>0.4s Triage Read &bull; Zero Login Required</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.03em] text-text-primary leading-[1.06]">
              Life-saving{' '}
              <span className="text-accent-action">medical clarity</span>{' '}
              when seconds count.
            </h1>

            <p className="text-base sm:text-lg text-text-body-secondary max-w-xl leading-relaxed">
              MediQR equips first responders with verified allergies, blood group, active medications, and
              one-tap emergency calling from a single QR scan — with zero login barrier and zero residential address exposure.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <Link href="/signup?role=patient">
                <Button variant="navy" size="lg" className="w-full sm:w-auto">
                  Create Your MediQR ID
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Button>
              </Link>
              <Link href="/portal/doctor">
                <Button variant="primary" size="lg" className="w-full sm:w-auto">
                  Physician Portal
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            {/* First Responder Direct Lookup */}
            <div
              id="emergency-lookup"
              className="rounded-[24px] bg-white/95 backdrop-blur-md border border-[#101F3F]/15 p-6 shadow-ceiling"
            >
              <form onSubmit={handleLookup} className="space-y-4" noValidate>
                <div className="flex items-center justify-between gap-2 border-b border-[#101F3F]/10 pb-3">
                  <div className="flex items-center gap-2">
                    <QrCode className="h-4 w-4 text-accent-action" aria-hidden="true" />
                    <span className="text-xs font-mono font-semibold uppercase tracking-[0.08em] text-text-primary">
                      Responder Direct Token Lookup
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-clinical-verified-text shrink-0">
                    <span className="h-1.5 w-1.5 rounded-full bg-clinical-verified" aria-hidden="true" />
                    LIVE READY
                  </span>
                </div>

                <p className="text-sm text-text-body-secondary leading-relaxed">
                  Paste a patient&apos;s QR token UUID or triage URL to view verified emergency vitals, allergies, and one-tap emergency contacts.
                </p>

                <div className="space-y-3">
                  <Input
                    id="emergency-token"
                    aria-label="Emergency QR token UUID"
                    placeholder="Paste QR token UUID or triage URL..."
                    value={tokenInput}
                    onChange={(e) => {
                      setTokenInput(e.target.value);
                      if (tokenError) setTokenError('');
                    }}
                    error={tokenError}
                  />
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full font-bold"
                  >
                    <Search className="h-4 w-4 mr-1.5" aria-hidden="true" />
                    Access Triage
                  </Button>
                </div>

                <p className="text-xs text-text-body-secondary">
                  Reads strictly through security-definer RPC with zero authentication required.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Continuity 3-Step Flow */}
      <HowItWorks />

      {/* Two Dedicated Healthcare Surfaces */}
      <PortalSurfaces />

      {/* Dark Obsidian Security Showcase */}
      <SafetyHighlights />
    </div>
  );
}
