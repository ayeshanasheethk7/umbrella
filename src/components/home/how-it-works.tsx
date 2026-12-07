'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

function QrStageVisual() {
  return (
    <div className="mt-6 rounded-xl bg-pearl/90 border border-[#101E3C]/[0.07] p-3.5 flex items-center justify-between gap-3">
      <div className="flex items-center gap-2.5 min-w-0">
        <div
          style={{ background: 'linear-gradient(135deg, #101E3C, #1D4ED8)' }}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] text-white shadow-xs"
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
            <path
              d="M4 8V5.5C4 4.67 4.67 4 5.5 4H8M16 4h2.5C19.33 4 20 4.67 20 5.5V8M20 16v2.5c0 .83-.67 1.5-1.5 1.5H16M8 20H5.5C4.67 20 4 19.33 4 18.5V16"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="8.5" y="8.5" width="3" height="3" rx="0.5" fill="currentColor" />
            <rect x="12.5" y="12.5" width="3" height="3" rx="0.5" fill="currentColor" />
          </svg>
        </div>
        <div className="min-w-0">
          <div className="font-mono text-[11px] font-semibold text-navy truncate">CR80 Wallet Pass</div>
          <div className="font-mono text-[10px] text-text-secondary">Level Q &bull; Print Ready</div>
        </div>
      </div>
      <span className="shrink-0 rounded-md bg-ice border border-royal-500/20 px-2 py-1 font-mono text-[10px] font-semibold text-royal-600">
        300 DPI
      </span>
    </div>
  );
}

function VerifyStageVisual() {
  return (
    <div className="mt-6 rounded-xl bg-ice/55 border border-royal-500/15 p-3.5 flex items-center justify-between gap-3">
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-royal-600 text-white shadow-xs">
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
            <path
              d="M12 3L5 6v6c0 4.4 3 8.3 7 9 4-.7 7-4.6 7-9V6l-7-3z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M9 12.2l2 2 4-4.2"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div className="min-w-0">
          <div className="font-mono text-[11px] font-semibold text-navy truncate">Counter-Signed</div>
          <div className="font-mono text-[10px] text-text-body-secondary truncate">Verified Clinician</div>
        </div>
      </div>
      <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-clinical-verified" aria-hidden="true" />
    </div>
  );
}

function TriageStageVisual() {
  return (
    <div className="mt-6 rounded-xl bg-pearl/90 border border-[#101E3C]/[0.07] p-3.5 flex items-center justify-between gap-2">
      <span className="inline-flex items-center gap-1.5 rounded-md bg-navy px-2.5 py-1 font-mono text-[10px] font-semibold text-white">
        <span className="h-1.5 w-1.5 rounded-full bg-clinical-verified" aria-hidden="true" />
        0.4s Scan
      </span>
      <div className="flex items-center gap-1.5">
        <span className="rounded-md bg-[#FFF1F4] border border-clinical-critical/30 px-2 py-0.5 font-mono text-[10px] font-bold text-clinical-critical-text">
          O+
        </span>
        <span className="rounded-md bg-clinical-critical px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
          ICE Dial
        </span>
      </div>
    </div>
  );
}

const STAGES = [
  {
    num: '01',
    title: 'Create & Print Your Pass',
    description:
      'Build your emergency profile in minutes and export a print-ready 300 DPI wallet card or mobile lock-screen pass.',
    visual: QrStageVisual,
  },
  {
    num: '02',
    title: 'Physician Verification',
    description:
      'Your doctor reviews and counter-signs critical diagnoses and allergies so responders trust every detail on screen.',
    visual: VerifyStageVisual,
  },
  {
    num: '03',
    title: 'Zero-Login Roadside Read',
    description:
      'Any paramedic scans your QR pass with a standard phone camera to view critical vitals and dial ICE in one tap.',
    visual: TriageStageVisual,
  },
] as const;

/**
 * Section 2: Clinical Continuity (exact mediqr.html editorial rhythm & cursor-tracking reveal cards)
 */
export function HowItWorks() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  const handleCardMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--cx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--cy', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="continuity"
      className="relative z-10 w-full bg-pearl/95 backdrop-blur-[2px] py-24 lg:py-[104px] scroll-mt-16"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="max-w-[680px] mb-14">
          <p className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-royal-600 mb-3.5">
            Clinical Continuity
          </p>
          <h2
            style={{ fontSize: 'clamp(2rem, 3.3vw, 2.75rem)' }}
            className="font-display font-extrabold tracking-[-0.035em] leading-[1.1] text-navy mb-3.5 text-balance"
          >
            From clinic chart to{' '}
            <span className="h1-accent text-[1.08em]">roadside triage</span> in seconds.
          </h2>
          <p className="text-[1.02rem] leading-[1.6] text-text-body-secondary text-pretty">
            Three steps connect your physician-verified record to any paramedic camera&mdash;without
            app downloads or account logins.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {STAGES.map((item, idx) => {
            const StageVisual = item.visual;
            return (
              <motion.article
                key={item.num}
                onPointerMove={handleCardMove}
                initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0.01, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.42, ease: [0.22, 1, 0.36, 1], delay: idx * 0.07 }
                }
                className="aura-reveal-card h-full flex flex-col justify-between p-8"
              >
                <div className="relative z-10">
                  <div
                    style={{
                      background: 'linear-gradient(135deg, #101E3C, #2563EB)',
                      WebkitBackgroundClip: 'text',
                      backgroundClip: 'text',
                      color: 'transparent',
                    }}
                    className="font-serif italic text-[2.35rem] leading-none mb-5 select-none"
                  >
                    {item.num}
                  </div>
                  <h3 className="font-display text-[1.25rem] font-bold tracking-[-0.02em] text-navy mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-[0.94rem] leading-[1.6] text-text-body-secondary text-pretty">
                    {item.description}
                  </p>
                </div>

                <div className="relative z-10">
                  <StageVisual />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
