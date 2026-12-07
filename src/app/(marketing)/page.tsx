'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { SPRINGS } from '@/lib/motion';
import { HeroPassStage } from '@/components/home/hero-pass-stage';
import { HowItWorks } from '@/components/home/how-it-works';
import { PortalSurfaces } from '@/components/home/portal-surfaces';
import { TriageSimulator } from '@/components/home/triage-simulator';
import { SafetyHighlights } from '@/components/home/safety-highlights';

const TRUST_BADGES = [
  'Print-Ready 300 DPI CR80',
  'Instant QR Kill-Switch',
  'Clinician Counter-Signed',
] as const;

/**
 * Magnetic primary CTA with subtle spring cursor pull (max +/-4px) and arrow glide.
 */
function MagneticPrimaryCta({ href, children }: { href: string; children: React.ReactNode }) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, SPRINGS.magneticCta);
  const springY = useSpring(y, SPRINGS.magneticCta);

  const handleMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
    x.set(Math.max(-4, Math.min(4, dx)));
    y.set(Math.max(-4, Math.min(4, dy)));
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={prefersReducedMotion ? undefined : { x: springX, y: springY }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
      transition={SPRINGS.magneticCta}
      className="w-full sm:w-auto"
    >
      <Link
        href={href}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        className="group inline-flex h-12 min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-6 text-sm font-semibold text-white shadow-[0_2px_10px_rgba(15,23,42,0.18)] hover:bg-slate-800 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] focus-visible:ring-offset-2"
      >
        <span>{children}</span>
        <ArrowRight
          className="h-4 w-4 text-[#14B8A6] transition-transform duration-150 group-hover:translate-x-[3px]"
          aria-hidden="true"
        />
      </Link>
    </motion.div>
  );
}

export default function HomePage() {
  return (
    <div className="flex flex-col items-center">
      {/* Section 1: Asymmetric Hero with Interactive 3D CR80 Pass & Lookup Toggle */}
      <section className="w-full max-w-[1200px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2.5 rounded-lg bg-white border border-slate-200/80 px-3 py-1.5 shadow-xs font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#0F172A] tabular-nums">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
              </span>
              <span>0.4s Triage Read &bull; Zero Login Required</span>
            </div>

            <h1
              style={{ fontSize: 'clamp(2.5rem, 4.5vw, 3.75rem)' }}
              className="font-display font-extrabold tracking-[-0.035em] leading-[1.06] text-[#0F172A] text-balance"
            >
              Life-saving{' '}
              <span className="text-[#0D9488]">medical clarity</span>{' '}
              when seconds count.
            </h1>

            <p className="text-[1.125rem] leading-[1.6] tracking-[-0.01em] text-[#475569] max-w-[52ch] text-pretty">
              One scan gives paramedics your blood type, critical allergies, medications, and emergency
              contacts&mdash;instantly verified by your physician, with zero home address exposure.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <MagneticPrimaryCta href="/signup?role=patient">
                Create Your MediQR ID
              </MagneticPrimaryCta>
              <Link
                href="/portal/doctor"
                className="inline-flex h-12 min-h-[48px] w-full sm:w-auto items-center justify-center rounded-xl bg-white border border-slate-200 px-6 text-sm font-semibold text-[#0F172A] shadow-xs hover:border-[#0D9488]/40 hover:text-[#0F766E] active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] focus-visible:ring-offset-2"
              >
                Physician Portal
              </Link>
            </div>

            {/* Micro Trust Strip */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2">
              {TRUST_BADGES.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#64748B]"
                >
                  <Check className="h-3.5 w-3.5 text-[#0D9488] shrink-0" strokeWidth={2.2} aria-hidden="true" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroPassStage />
          </div>
        </div>
      </section>

      {/* Section 2: Clinical Continuity Workflow */}
      <HowItWorks />

      {/* Section 3: Two Dedicated Clinical Surfaces */}
      <PortalSurfaces />

      {/* Section 4: Interactive Paramedic Triage Simulator */}
      <TriageSimulator />

      {/* Section 5: Privacy & Life-Safety Architecture (Midnight Vault) */}
      <SafetyHighlights />
    </div>
  );
}
