'use client';

import React from 'react';
import Link from 'next/link';
import { useReducedMotion } from 'framer-motion';
import { Check, RefreshCw, ShieldAlert, ShieldCheck } from 'lucide-react';
import { MagneticLink } from '@/components/ui/magnetic-cta';

/**
 * Section 3: Dedicated Surfaces (Patient Portal vs. Doctor Clinical Portal)
 * Matches mediqr.html's Ice-to-Pearl gradient band, cursor-tracking frosted cards,
 * Ice/Royal check dots, and magnetic working portal CTAs.
 */
export function PortalSurfaces() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  const handleCardMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--cx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--cy', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="portals"
      style={{
        background: 'linear-gradient(180deg, #F8FBFF 0%, #E3F1FC 18%, #ECF5FD 78%, #F8FBFF 100%)',
      }}
      className="relative z-10 w-full py-24 lg:py-[104px] border-t border-[#101E3C]/[0.07] scroll-mt-16"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="text-center max-w-[680px] mx-auto mb-14">
          <p className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-royal-600 mb-3.5">
            Dedicated Surfaces
          </p>
          <h2
            style={{ fontSize: 'clamp(2rem, 3.3vw, 2.75rem)' }}
            className="font-display font-extrabold tracking-[-0.035em] leading-[1.1] text-navy mb-3.5 text-balance"
          >
            Built for patients and clinicians.
          </h2>
          <p className="text-[1.02rem] leading-[1.6] text-text-body-secondary text-balance">
            Separate portals keep personal medical IDs effortless to manage and clinical records reliable under pressure.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Card 1: Patient Portal */}
          <article
            onPointerMove={handleCardMove}
            className="aura-reveal-card h-full flex flex-col justify-between p-7 sm:p-8"
          >
            <div className="relative z-10">
              {/* Inset QR Studio Preview */}
              <div className="rounded-xl bg-pearl/90 border border-[#101E3C]/[0.07] p-4 mb-6 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-navy">
                    Emergency QR Studio
                  </span>
                  <span className="rounded-md bg-ice border border-royal-500/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-royal-600">
                    Error Correction Q
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg bg-white border border-[#101E3C]/[0.08] px-2.5 py-1 font-mono text-[11px] font-medium text-navy">
                    300 DPI CR80
                  </span>
                  <span className="rounded-lg bg-white border border-[#101E3C]/[0.08] px-2.5 py-1 font-mono text-[11px] font-medium text-navy">
                    1080px Lock Screen
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#FFF1F4] border border-clinical-critical/30 px-2.5 py-1 font-mono text-[11px] font-semibold text-clinical-critical-text">
                    <RefreshCw className="h-3 w-3" aria-hidden="true" />
                    Revoke &amp; Rotate QR
                  </span>
                </div>
              </div>

              <p className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-royal-600 mb-2">
                For Individuals
              </p>
              <h3 className="font-display text-[1.5rem] font-bold tracking-[-0.02em] text-navy mb-2.5">
                Patient Portal
              </h3>
              <p className="text-[0.94rem] leading-[1.6] text-text-body-secondary text-pretty">
                Generate high-resilience QR passes, export print-ready CR80 cards, and revoke lost tokens instantly.
              </p>

              <ul className="mt-5 mb-7 grid gap-2.5">
                {[
                  'High-resilience Level Q QR codes built to scan when scratched or wet',
                  '300 DPI CR80 wallet card & 1080px lock-screen exports',
                  'One-tap QR kill-switch for lost or stolen cards',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-[0.92rem] text-text-body-secondary">
                    <span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-ice text-royal-600">
                      <Check className="h-3 w-3" strokeWidth={2.6} aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <MagneticLink href="/portal/patient" variant="primary" className="w-full sm:w-auto">
                Open Patient Portal &rarr;
              </MagneticLink>
              <Link
                href="/signup?role=patient"
                className="inline-flex h-[44px] min-h-[44px] items-center justify-center rounded-[11px] bg-white/90 border border-[#101E3C]/12 px-5 text-sm font-semibold text-navy hover:border-royal-500/35 hover:text-royal-600 active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-500"
              >
                Create MediQR ID
              </Link>
            </div>
          </article>

          {/* Card 2: Doctor Clinical Portal */}
          <article
            onPointerMove={handleCardMove}
            className="aura-reveal-card h-full flex flex-col justify-between p-7 sm:p-8"
          >
            <div className="relative z-10">
              {/* Inset Clinical Safety Preview */}
              <div className="rounded-xl bg-ice/55 border border-royal-500/15 p-4 mb-6 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-clinical-critical-text">
                    <ShieldAlert className="h-3.5 w-3.5 text-clinical-critical" aria-hidden="true" />
                    Persistent Allergy Alert: Penicillin
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-royal-600">
                    <ShieldCheck className="h-3.5 w-3.5 text-royal-600" aria-hidden="true" />
                    Verified Workflow
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg bg-white border border-royal-500/15 px-2.5 py-1 font-mono text-[11px] font-medium text-navy">
                    Multi-Modal Lookup
                  </span>
                  <span className="rounded-lg bg-white border border-royal-500/15 px-2.5 py-1 font-mono text-[11px] font-medium text-royal-600">
                    Clinician Counter-Signed
                  </span>
                </div>
              </div>

              <p className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-royal-600 mb-2">
                For Clinicians
              </p>
              <h3 className="font-display text-[1.5rem] font-bold tracking-[-0.02em] text-navy mb-2.5">
                Doctor Clinical Portal
              </h3>
              <p className="text-[0.94rem] leading-[1.6] text-text-body-secondary text-pretty">
                Verify patient diagnoses, counter-sign critical allergy banners, and maintain a reliable clinical record.
              </p>

              <ul className="mt-5 mb-7 grid gap-2.5">
                {[
                  'Instant multi-modal QR, code, phone, or name lookup',
                  'Persistent allergy & blood-type read-only safety banner',
                  'Conflict-safe record updates with verified physician counter-signing',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-[0.92rem] text-text-body-secondary">
                    <span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-ice text-royal-600">
                      <Check className="h-3 w-3" strokeWidth={2.6} aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <MagneticLink href="/portal/doctor" variant="royal" className="w-full sm:w-auto">
                Open Doctor Portal &rarr;
              </MagneticLink>
              <Link
                href="/signup?role=doctor"
                className="inline-flex h-[44px] min-h-[44px] items-center justify-center rounded-[11px] bg-white/90 border border-[#101E3C]/12 px-5 text-sm font-semibold text-navy hover:border-royal-500/35 hover:text-royal-600 active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-500"
              >
                Physician Onboarding
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
