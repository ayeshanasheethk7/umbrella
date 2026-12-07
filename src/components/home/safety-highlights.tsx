'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { PhoneCall, Lock, ShieldCheck, RefreshCw } from 'lucide-react';
import { scrollRevealVariants } from '@/lib/motion';

const HIGHLIGHTS = [
  {
    icon: Lock,
    title: 'Zero Address Leaks',
    description:
      'Residential addresses and family dependents are strictly excluded from the public triage RPC, HTML, and JSON.',
    accent: 'text-ice-accent',
  },
  {
    icon: PhoneCall,
    title: '56px One-Tap Roadside Dial',
    description:
      'High-contrast call action pinned to the bottom of every triage scan for instant emergency contact dialing.',
    accent: 'text-ice-accent',
  },
  {
    icon: ShieldCheck,
    title: 'Postgres RLS & Physician Gate',
    description:
      'Doctor accounts start pending until licensed review. All clinical mutations are verified by server-side triggers.',
    accent: 'text-ice-accent',
  },
  {
    icon: RefreshCw,
    title: 'Instant QR Revocation',
    description:
      'Rotate your emergency token in one tap if a physical wallet card is lost — previous QR codes return 404 immediately.',
    accent: 'text-ice-accent',
  },
] as const;

/**
 * Authoritative dark midnight-navy showcase band (Rule 01: [data-theme="dark"] showcase only).
 */
export function SafetyHighlights() {
  return (
    <section
      data-theme="dark"
      className="w-full bg-canvas text-text-primary py-24 md:py-32 border-t border-ice-accent/20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-mono font-bold uppercase tracking-[0.14em] text-ice-accent">
            Privacy & Security Architecture
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-text-primary">
            Engineered for life-safety data without compromises.
          </h2>
          <p className="mt-3 text-base text-text-body-secondary leading-relaxed">
            Every query, route, and card export enforces least-privilege medical boundaries in Postgres.
          </p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                variants={scrollRevealVariants}
                className="rounded-[20px] bg-surface border border-ice-accent/20 p-6 sm:p-7"
              >
                <div className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent-action/20 border border-ice-accent/25 ${item.accent}`}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold tracking-tight text-text-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-text-body-secondary leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
