'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Lock, PhoneCall, ShieldCheck, RefreshCw, ChevronDown, Terminal } from 'lucide-react';
import { SPRINGS } from '@/lib/motion';

const HIGHLIGHTS = [
  {
    icon: Lock,
    title: 'Zero Residential Address Exposure',
    description:
      'Emergency scans expose only life-saving clinical data and ICE contacts—never your home address or government IDs.',
  },
  {
    icon: PhoneCall,
    title: '56px One-Tap Roadside Dial',
    description:
      'Oversized, glove-friendly emergency call controls engineered for high-stress triage and one-handed operation.',
  },
  {
    icon: ShieldCheck,
    title: 'Clinician-Verified Access Gate',
    description:
      'Every medical update is strictly scoped to the patient and licensed verifying physician with full audit logging.',
  },
  {
    icon: RefreshCw,
    title: 'Instant QR Kill-Switch',
    description:
      'Lost your wallet? Rotate your emergency token in one tap—old printed passes are invalidated globally within milliseconds.',
  },
] as const;

const TECHNICAL_SPECS = [
  {
    label: 'Postgres Row Level Security (RLS)',
    detail:
      'Every clinical, profile, and appointment table enforces per-user and approved-physician policies directly inside Postgres.',
  },
  {
    label: 'Whitelisted SECURITY DEFINER RPC',
    detail:
      'Public roadside triage reads strictly through get_emergency_triage_by_token(uuid) with zero anon table privileges.',
  },
  {
    label: 'Column-Level GRANT Protection',
    detail:
      'Account role, doctor approval status, patient code, and QR tokens cannot be modified by client mutations.',
  },
  {
    label: 'Optimistic Concurrency & Triggers',
    detail:
      'Verification stamps are set exclusively by BEFORE UPDATE database triggers with stale-write conflict checks.',
  },
] as const;

/**
 * Section 5: Privacy & Life-Safety Architecture (Royal Navy Band)
 * Exact mediqr.html dark navy gradient, top radial royal glow, 2x2 cursor-tracking spotlight cards,
 * plus collapsible Technical Architecture drawer.
 */
export function SafetyHighlights() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [techDrawerOpen, setTechDrawerOpen] = useState(false);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--cx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--cy', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="security"
      data-theme="dark"
      className="aura-security-band relative z-10 w-full py-24 lg:py-[104px] scroll-mt-16"
    >
      <div aria-hidden="true" className="aura-security-glow" />

      <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="text-center max-w-[680px] mx-auto mb-14">
          <p className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-glacier mb-3.5">
            Privacy &amp; Life-Safety Architecture
          </p>
          <h2
            style={{ fontSize: 'clamp(2rem, 3.3vw, 2.75rem)' }}
            className="font-display font-extrabold tracking-[-0.035em] leading-[1.1] text-white text-balance"
          >
            Engineered for life-safety data without compromises.
          </h2>
        </div>

        <motion.div
          initial={prefersReducedMotion ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.07 } },
          }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                onPointerMove={handleCardPointerMove}
                variants={
                  prefersReducedMotion
                    ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } }
                    : {
                        hidden: { opacity: 0.01, y: 18 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
                        },
                      }
                }
                className="aura-dark-card p-8"
              >
                <div className="relative z-10">
                  <div className="mb-[18px] inline-flex h-[38px] w-[38px] items-center justify-center rounded-[10px] bg-royal-500/20 border border-azure/35 text-glacier">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-[1.25rem] font-bold tracking-[-0.02em] text-white mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-[0.94rem] leading-[1.6] text-glacier/85 text-pretty">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Collapsible Technical Architecture Drawer */}
        <div className="mt-10 pt-8 border-t border-glacier/15 flex flex-col items-center">
          <button
            type="button"
            aria-expanded={techDrawerOpen}
            onClick={() => setTechDrawerOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] items-center gap-2.5 rounded-xl bg-[#14264C]/70 border border-glacier/20 px-4 py-2.5 font-mono text-xs font-medium text-glacier hover:text-white hover:border-azure/45 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure"
          >
            <Terminal className="h-3.5 w-3.5 text-azure shrink-0" aria-hidden="true" />
            <span>Inspect Technical Architecture (Postgres RLS &amp; Security-Definer RPC)</span>
            <ChevronDown
              className={`h-4 w-4 text-azure transition-transform duration-200 ${
                techDrawerOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          <AnimatePresence initial={false}>
            {techDrawerOpen && (
              <motion.div
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                transition={SPRINGS.tactileCard}
                className="overflow-hidden w-full"
              >
                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 rounded-2xl bg-[#0D1B38]/85 border border-glacier/15 p-5 sm:p-6">
                  {TECHNICAL_SPECS.map((spec) => (
                    <div key={spec.label} className="space-y-1">
                      <p className="font-mono text-xs font-semibold text-azure">
                        {spec.label}
                      </p>
                      <p className="text-xs leading-relaxed text-glacier/85">
                        {spec.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
