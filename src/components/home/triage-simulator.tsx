'use client';

import React, { useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { TriageSimulatorViewport } from './triage-simulator-viewport';

/**
 * Section 4: Interactive Paramedic Triage Simulator
 * Lets visitors toggle Active vs. Revoked (Kill-Switch) and Daylight vs. Night Ambulance Mode.
 */
export function TriageSimulator() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [passStatus, setPassStatus] = useState<'active' | 'revoked'>('active');
  const [ambientMode, setAmbientMode] = useState<'daylight' | 'night'>('daylight');

  const isNight = ambientMode === 'night';

  return (
    <section
      id="roadside-simulator"
      className="w-full bg-white border-y border-slate-900/[0.07] py-16 lg:py-20 scroll-mt-20"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#0D9488]">
                Live Roadside Simulation
              </p>
              <h2
                style={{ fontSize: 'clamp(1.875rem, 3vw, 2.5rem)' }}
                className="mt-2.5 font-display font-bold tracking-[-0.025em] leading-[1.14] text-[#0F172A] text-balance"
              >
                See what paramedics see in 0.4 seconds.
              </h2>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#475569] max-w-[50ch] text-pretty">
                Test how MediQR prioritizes life-safety alerts for first responders and immediately terminates access when a lost pass is revoked.
              </p>
            </div>

            <div className="space-y-2">
              <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#64748B]">
                Pass State
              </span>
              <div
                role="group"
                aria-label="Simulate pass status"
                className="inline-flex w-full sm:w-auto rounded-xl bg-[#F1F5F9] border border-slate-900/[0.08] p-1 gap-1"
              >
                <button
                  type="button"
                  aria-pressed={passStatus === 'active'}
                  onClick={() => setPassStatus('active')}
                  className={`flex-1 sm:flex-initial min-h-[44px] px-4 rounded-[10px] text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] ${
                    passStatus === 'active'
                      ? 'bg-white text-[#0F172A] shadow-xs'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  Simulate Active Pass
                </button>
                <button
                  type="button"
                  aria-pressed={passStatus === 'revoked'}
                  onClick={() => setPassStatus('revoked')}
                  className={`flex-1 sm:flex-initial min-h-[44px] px-4 rounded-[10px] text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F43F5E] ${
                    passStatus === 'revoked'
                      ? 'bg-[#FFF1F2] text-[#BE123C] border border-[#F43F5E]/25 shadow-xs'
                      : 'text-[#475569] hover:text-[#BE123C]'
                  }`}
                >
                  Simulate Revoked (Kill-Switch)
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#64748B]">
                Responder Lighting
              </span>
              <div
                role="group"
                aria-label="Simulate lighting condition"
                className="inline-flex w-full sm:w-auto rounded-xl bg-[#F1F5F9] border border-slate-900/[0.08] p-1 gap-1"
              >
                <button
                  type="button"
                  aria-pressed={!isNight}
                  onClick={() => setAmbientMode('daylight')}
                  className={`flex-1 sm:flex-initial inline-flex min-h-[44px] items-center justify-center gap-1.5 px-4 rounded-[10px] text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] ${
                    !isNight
                      ? 'bg-white text-[#0F172A] shadow-xs'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  <Sun className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
                  <span>Daylight High-Contrast</span>
                </button>
                <button
                  type="button"
                  aria-pressed={isNight}
                  onClick={() => setAmbientMode('night')}
                  className={`flex-1 sm:flex-initial inline-flex min-h-[44px] items-center justify-center gap-1.5 px-4 rounded-[10px] text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] ${
                    isNight
                      ? 'bg-[#0F172A] text-white shadow-xs'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  <Moon className="h-3.5 w-3.5 text-[#14B8A6]" aria-hidden="true" />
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
