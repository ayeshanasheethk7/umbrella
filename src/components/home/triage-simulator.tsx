'use client';

import React, { useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { TriageSimulatorViewport } from './triage-simulator-viewport';

/**
 * Section 4: Interactive Paramedic Triage Simulator
 * Harmonized strictly into the Pearl / Ice / Royal Navy palette with seamless transitions.
 */
export function TriageSimulator() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [passStatus, setPassStatus] = useState<'active' | 'revoked'>('active');
  const [ambientMode, setAmbientMode] = useState<'daylight' | 'night'>('daylight');

  const isNight = ambientMode === 'night';

  return (
    <section
      id="roadside-simulator"
      className="relative z-10 w-full bg-pearl/95 border-t border-[#101E3C]/[0.07] py-20 lg:py-24 scroll-mt-20"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-royal-600">
                Live Roadside Simulation
              </p>
              <h2
                style={{ fontSize: 'clamp(2rem, 3.2vw, 2.65rem)' }}
                className="mt-3 font-display font-extrabold tracking-[-0.035em] leading-[1.1] text-navy text-balance"
              >
                See what paramedics see in{' '}
                <span className="h1-accent text-[1.08em]">0.4 seconds.</span>
              </h2>
              <p className="mt-3.5 text-[1rem] leading-[1.6] text-text-body-secondary max-w-[50ch] text-pretty">
                Test how MediQR prioritizes life-safety alerts for first responders and immediately
                terminates access when a lost pass is revoked.
              </p>
            </div>

            <div className="space-y-2">
              <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-text-secondary">
                Pass State
              </span>
              <div
                role="group"
                aria-label="Simulate pass status"
                className="inline-flex w-full sm:w-auto rounded-[13px] bg-ice/80 border border-[#101E3C]/[0.08] p-1 gap-1"
              >
                <button
                  type="button"
                  aria-pressed={passStatus === 'active'}
                  onClick={() => setPassStatus('active')}
                  className={`flex-1 sm:flex-initial min-h-[44px] px-4 rounded-[10px] text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-500 ${
                    passStatus === 'active'
                      ? 'bg-white text-navy shadow-xs'
                      : 'text-text-body-secondary hover:text-navy'
                  }`}
                >
                  Simulate Active Pass
                </button>
                <button
                  type="button"
                  aria-pressed={passStatus === 'revoked'}
                  onClick={() => setPassStatus('revoked')}
                  className={`flex-1 sm:flex-initial min-h-[44px] px-4 rounded-[10px] text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clinical-critical ${
                    passStatus === 'revoked'
                      ? 'bg-[#FFF1F4] text-clinical-critical-text border border-clinical-critical/30 shadow-xs'
                      : 'text-text-body-secondary hover:text-clinical-critical-text'
                  }`}
                >
                  Simulate Revoked (Kill-Switch)
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-text-secondary">
                Responder Lighting
              </span>
              <div
                role="group"
                aria-label="Simulate lighting condition"
                className="inline-flex w-full sm:w-auto rounded-[13px] bg-ice/80 border border-[#101E3C]/[0.08] p-1 gap-1"
              >
                <button
                  type="button"
                  aria-pressed={!isNight}
                  onClick={() => setAmbientMode('daylight')}
                  className={`flex-1 sm:flex-initial inline-flex min-h-[44px] items-center justify-center gap-1.5 px-4 rounded-[10px] text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-500 ${
                    !isNight
                      ? 'bg-white text-navy shadow-xs'
                      : 'text-text-body-secondary hover:text-navy'
                  }`}
                >
                  <Sun className="h-3.5 w-3.5 text-royal-600" aria-hidden="true" />
                  <span>Daylight High-Contrast</span>
                </button>
                <button
                  type="button"
                  aria-pressed={isNight}
                  onClick={() => setAmbientMode('night')}
                  className={`flex-1 sm:flex-initial inline-flex min-h-[44px] items-center justify-center gap-1.5 px-4 rounded-[10px] text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-500 ${
                    isNight
                      ? 'bg-navy text-white shadow-xs'
                      : 'text-text-body-secondary hover:text-navy'
                  }`}
                >
                  <Moon className="h-3.5 w-3.5 text-azure" aria-hidden="true" />
                  <span>Night Ambulance Mode</span>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <TriageSimulatorViewport
              passStatus={passStatus}
              isNight={isNight}
              prefersReducedMotion={prefersReducedMotion}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
