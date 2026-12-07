'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

function QrStageVisual() {
  return (
    <div className="rounded-xl bg-[#F8FAFC] border border-slate-900/[0.07] p-3.5 flex items-center justify-between gap-3">
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0F172A] text-[#14B8A6] transition-transform duration-200 group-hover:scale-105">
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
            <path
              d="M4 8V5.5C4 4.67 4.67 4 5.5 4H8M16 4h2.5C19.33 4 20 4.67 20 5.5V8M20 16v2.5c0 .83-.67 1.5-1.5 1.5H16M8 20H5.5C4.67 20 4 19.33 4 18.5V16"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="origin-center transition-transform duration-200 group-hover:scale-110"
            />
            <rect x="8.5" y="8.5" width="3" height="3" rx="0.5" fill="currentColor" />
            <rect x="12.5" y="12.5" width="3" height="3" rx="0.5" fill="currentColor" />
          </svg>
        </div>
        <div className="min-w-0">
          <div className="font-mono text-[11px] font-semibold text-[#0F172A] truncate">CR80 Wallet Pass</div>
          <div className="font-mono text-[10px] text-[#64748B]">Level Q &bull; Print Ready</div>
        </div>
      </div>
      <span className="shrink-0 rounded-md bg-[#F0FDFA] border border-[#0D9488]/25 px-2 py-1 font-mono text-[10px] font-semibold text-[#0F766E]">
        300 DPI
      </span>
    </div>
  );
}

function VerifyStageVisual() {
  return (
    <div className="rounded-xl bg-[#F0FDFA]/70 border border-[#0D9488]/20 p-3.5 flex items-center justify-between gap-3">
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0D9488] text-white">
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
            <path
              d="M12 3L5 6v6c0 4.4 3 8.3 7 9 4-.7 7-4.6 7-9V6l-7-3z"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M9 12.2l2 2 4-4.2"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform duration-200 origin-center group-hover:scale-110"
            />
          </svg>
        </div>
        <div className="min-w-0">
          <div className="font-mono text-[11px] font-semibold text-[#0F766E] truncate">Counter-Signed</div>
          <div className="font-mono text-[10px] text-[#475569] truncate">License #MCI-48291</div>
        </div>
      </div>
      <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#10B981]" aria-hidden="true" />
    </div>
  );
}

function TriageStageVisual() {
  return (
    <div className="rounded-xl bg-[#F8FAFC] border border-slate-900/[0.07] p-3.5 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-md bg-[#0F172A] px-2 py-1 font-mono text-[10px] font-semibold text-white">
          <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] group-hover:animate-ping" aria-hidden="true" />
          0.4s Scan
        </span>
      </div>
      <div className="flex items-center gap-1.5">
        <span className="rounded-md bg-[#FFF1F2] border border-[#F43F5E]/30 px-2 py-0.5 font-mono text-[10px] font-bold text-[#BE123C]">
          O&minus;
        </span>
        <span className="rounded-md bg-[#F43F5E] px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
          Penicillin
        </span>
      </div>
    </div>
  );
}

const STAGES = [
  {
    step: 'STAGE 01',
    title: 'Create & Print Your Pass',
    description:
      'Build your emergency medical profile in minutes and export a print-ready wallet card or lock-screen pass.',
    visual: QrStageVisual,
  },
  {
    step: 'STAGE 02',
    title: 'Licensed Physician Verification',
    description:
      'Your doctor reviews and counter-signs critical diagnoses and allergies so responders trust every detail on screen.',
    visual: VerifyStageVisual,
  },
  {
    step: 'STAGE 03',
    title: 'Zero-Login Roadside Triage',
    description:
      'Any paramedic scans your QR code with a standard phone camera to view life-saving data and dial ICE in one tap.',
    visual: TriageStageVisual,
  },
] as const;

/**
 * Section 2: Clinical Continuity Workflow
 * Equal-height visual stage cards with desktop dashed teal connector line.
 */
export function HowItWorks() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <section className="w-full py-20 lg:py-28">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12 lg:mb-14">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#0D9488]">
            Clinical Continuity
          </p>
          <h2
            style={{ fontSize: 'clamp(1.875rem, 3vw, 2.5rem)' }}
            className="mt-2.5 font-display font-bold tracking-[-0.025em] leading-[1.14] text-[#0F172A] text-balance"
          >
            From clinic chart to roadside emergency in seconds.
          </h2>
        </div>

        <div className="relative">
          {/* Horizontal Dashed Teal Connector Line (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-14 left-[16%] right-[16%] h-px border-t-2 border-dashed border-[#0D9488]/25 z-0"
          />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {STAGES.map((item, idx) => {
              const StageVisual = item.visual;
              return (
                <motion.article
                  key={item.step}
                  initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0.01, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.42, ease: [0.22, 1, 0.36, 1], delay: idx * 0.07 }
                  }
                  className="group h-full flex flex-col justify-between rounded-2xl bg-white border border-slate-900/[0.08] shadow-ceiling hover:shadow-card-hover transition-shadow p-6"
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0D9488]">
                        {item.step}
                      </span>
                      <span className="h-2 w-2 rounded-full bg-[#0D9488]/30 group-hover:bg-[#0D9488] transition-colors" aria-hidden="true" />
                    </div>

                    <StageVisual />

                    <div className="space-y-2 pt-1">
                      <h3 className="font-display text-xl font-bold tracking-[-0.015em] leading-[1.28] text-[#0F172A]">
                        {item.title}
                      </h3>
                      <p className="text-[15px] leading-[1.6] text-[#475569] text-pretty">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
