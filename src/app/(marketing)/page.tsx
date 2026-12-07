'use client';

import React from 'react';
import { HeroPassStage } from '@/components/home/hero-pass-stage';
import { HeroCr80Pass } from '@/components/home/hero-cr80-pass';
import { HowItWorks } from '@/components/home/how-it-works';
import { PortalSurfaces } from '@/components/home/portal-surfaces';
import { TriageSimulator } from '@/components/home/triage-simulator';
import { SafetyHighlights } from '@/components/home/safety-highlights';

export default function HomePage() {
  return (
    <div className="flex flex-col items-center w-full">
      {/* Section 1: Adaptive Living Aura™ Hero Stage */}
      <section className="aura-hero-stage w-full min-h-[calc(92vh-72px)] flex items-center">
        <div className="relative z-10 w-full max-w-[1240px] mx-auto px-5 sm:px-8 pt-12 pb-24 lg:pt-16 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-royal-600">
                Clinical Emergency Medical ID
              </p>

              <h1
                style={{ fontSize: 'clamp(2.65rem, 4.7vw, 4.15rem)' }}
                className="font-display font-extrabold leading-[1.02] tracking-[-0.04em] text-navy text-balance"
              >
                Life-saving{' '}
                <span className="h1-accent inline-block text-[1.14em]">medical clarity</span>{' '}
                when seconds count.
              </h1>

              <p className="text-[1.075rem] leading-[1.65] text-text-body-secondary max-w-[44ch] text-pretty">
                One scan gives paramedics your blood type, critical allergies, and physician-verified
                history&mdash;with zero login friction and zero home address exposure.
              </p>

              <div className="pt-2">
                <HeroPassStage />
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroCr80Pass />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Clinical Continuity */}
      <HowItWorks />

      {/* Section 3: Dedicated Surfaces */}
      <PortalSurfaces />

      {/* Section 4: Live Roadside Simulation */}
      <TriageSimulator />

      {/* Section 5: Privacy & Life-Safety Architecture (Royal Navy Band) */}
      <SafetyHighlights />
    </div>
  );
}
