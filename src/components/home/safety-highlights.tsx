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
      'Emergency scans expose only life-saving clinical data and ICE numbers—never your home address, government IDs, or billing records.',
    tone: 'text-[#14B8A6] bg-[#14B8A6]/10 border-[#14B8A6]/25',
  },
  {
    icon: PhoneCall,
    title: '56px One-Tap Roadside Dial',
    description:
      'Oversized, glove-friendly emergency contact buttons engineered for high-stress roadside triage and one-handed operation.',
    tone: 'text-[#F43F5E] bg-[#F43F5E]/10 border-[#F43F5E]/25',
  },
  {
    icon: ShieldCheck,
    title: 'Clinician-Verified Access Gate',
    description:
      'Every medical update is strictly scoped to the patient and licensed verifying physician with full cryptographic audit logging.',
    tone: 'text-[#14B8A6] bg-[#14B8A6]/10 border-[#14B8A6]/25',
  },
  {
    icon: RefreshCw,
    title: 'Instant QR Kill-Switch',
    description:
      'Lost your wallet? Rotate your emergency token in one tap—old printed passes are invalidated globally within milliseconds.',
    tone: 'text-[#F43F5E] bg-[#F43F5E]/10 border-[#F43F5E]/25',
  },
] as const;

const TECHNICAL_SPECS = [
  {
    label: 'Postgres Row Level Security (RLS)',
    detail: 'Every clinical, profile, and appointment table enforces per-user and approved-physician policies directly inside Postgres.',
  },
  {
    label: 'Whitelisted SECURITY DEFINER RPC',
    detail: 'Public roadside triage reads strictly through get_emergency_triage_by_token(uuid) with zero anon table privileges.',
  },
  {
    label: 'Column-Level GRANT Protection',
    detail: 'Account role, doctor approval status, patient code, and QR tokens cannot be modified by client mutations.',
  },
  {
    label: 'Optimistic Concurrency & Triggers',
    detail: 'Verification stamps are set exclusively by BEFORE UPDATE database triggers with stale-write conflict checks.',
  },
] as const;

/**
 * Section 5: Privacy & Life-Safety Architecture (Dark Midnight Vault #090F1E).
 * Fixes scroll-reveal dim-card visibility bug (amount: 0.1, 70ms stagger) and adds
 * cursor-tracking spotlight borders + collapsible technical architecture drawer.
 */
export function SafetyHighlights() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [techDrawerOpen, setTechDrawerOpen] = useState(false);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="security"
      data-theme="dark"
      className="clinical-vault-bg w-full text-[#F8FAFC] py-20 lg:py-28 border-t border-slate-800 overflow-hidden scroll-mt-16"
    >
      {/* Masked 24px Dark Vault Micro-Grid */}
      <div aria-hidden="true" className="clinical-vault-grid absolute inset-0 z-0" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12 lg:mb-14">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#14B8A6]">
            Privacy &amp; Life-Safety Architecture
          </p>
          <h2
            style={{ fontSize: 'clamp(1.875rem, 3vw, 2.5rem)' }}
            className="mt-2.5 font-display font-bold tracking-[-0.025em] leading-[1.14] text-[#F8FAFC] text-balance"
          >
            Engineered for life-safety data without privacy compromises.
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-[#94A3B8] text-pretty">
            Strict least-privilege clinical boundaries ensure responders get vital facts fast while private records stay locked.
          </p>
        </div>

        {/* 2x2 Bento Grid with Shared Early Viewport Trigger (all 4 cards reveal reliably) */}
        <motion.div
          initial={prefersReducedMotion ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.07 } },
          }}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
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
                className="vault-spotlight-card rounded-2xl p-6 sm:p-7 transition-colors hover:border-[#14B8A6]/40"
              >
                <div className="relative z-10">
                  <div
                    className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border ${item.tone}`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-bold tracking-[-0.015em] text-[#F8FAFC]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-[#94A3B8] text-pretty">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Collapsible Technical Security Architecture Drawer */}
        <div className="mt-10 pt-8 border-t border-slate-800/80">
          <button
            type="button"
            aria-expanded={techDrawerOpen}
            onClick={() => setTechDrawerOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] items-center gap-2.5 rounded-xl bg-slate-900/80 border border-slate-700/70 px-4 py-2.5 font-mono text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#14B8A6]/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6]"
          >
            <Terminal className="h-3.5 w-3.5 text-[#14B8A6] shrink-0" aria-hidden="true" />
            <span>Inspect Technical Architecture (Postgres RLS &amp; Security-Definer RPC)</span>
            <ChevronDown
              className={`h-4 w-4 text-[#14B8A6] transition-transform duration-200 ${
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
                className="overflow-hidden"
              >
                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 rounded-2xl bg-slate-900/70 border border-slate-800 p-5 sm:p-6">
                  {TECHNICAL_SPECS.map((spec) => (
                    <div key={spec.label} className="space-y-1">
                      <p className="font-mono text-xs font-semibold text-[#14B8A6]">
                        {spec.label}
                      </p>
                      <p className="text-xs leading-relaxed text-[#94A3B8]">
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
