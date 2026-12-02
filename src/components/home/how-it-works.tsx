'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { QrCode, Stethoscope, Ambulance } from 'lucide-react';
import { scrollRevealVariants } from '@/lib/motion';

const STEPS = [
  {
    step: '01',
    title: 'Create & Print Your MediQR Pass',
    description:
      'Enter your blood group, emergency contact, and baseline conditions. Export a 1080px lock-screen QR or 300 DPI CR80 wallet card.',
    icon: QrCode,
    tone: 'text-accent-action bg-accent-action/10',
  },
  {
    step: '02',
    title: 'Licensed Physician Verification',
    description:
      'Approved doctors verify allergies, active prescriptions, and surgeries with trigger-stamped clinical authority and optimistic locking.',
    icon: Stethoscope,
    tone: 'text-clinical-verified-text bg-clinical-verified/12',
  },
  {
    step: '03',
    title: 'Zero-Login Roadside Triage',
    description:
      'First responders scan your QR to view critical allergies, blood type, and a 56px one-tap emergency call bar with zero login friction.',
    icon: Ambulance,
    tone: 'text-clinical-critical-text bg-clinical-critical/10',
  },
] as const;

export function HowItWorks() {
  return (
    <section className="w-full py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent-action">
            Clinical Continuity Loop
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-text-primary">
            From clinic chart to roadside emergency in seconds.
          </h2>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                variants={scrollRevealVariants}
                className="rounded-[20px] bg-surface border border-black/10 p-6 shadow-ceiling flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.tone}`}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-bold text-text-body-secondary">
                      STEP {item.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-text-body-secondary leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
