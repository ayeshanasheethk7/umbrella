'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { AlertOctagon, PhoneCall, ShieldCheck, ShieldOff, Pill } from 'lucide-react';
import { SPRINGS } from '@/lib/motion';

export function TriageSimulatorViewport({
  passStatus,
  isNight,
  prefersReducedMotion,
}: {
  passStatus: 'active' | 'revoked';
  isNight: boolean;
  prefersReducedMotion: boolean;
}) {
  return (
    <div className="w-full max-w-[388px] rounded-[28px] bg-navy p-2.5 shadow-pass-3d border border-glacier/20">
      <div
        className={`rounded-[22px] overflow-hidden transition-colors duration-200 ${
          isNight ? 'bg-navy-deep text-pearl' : 'bg-pearl text-navy'
        }`}
      >
        <div
          className={`px-4 py-3 border-b flex items-center justify-between text-[11px] font-mono font-semibold ${
            isNight
              ? 'bg-navy border-glacier/15 text-pearl'
              : 'bg-white border-[#101E3C]/[0.08] text-navy'
          }`}
        >
          <span className="inline-flex items-center gap-1.5">
            <span
              className={`h-2 w-2 rounded-full ${
                passStatus === 'active' ? 'bg-clinical-verified' : 'bg-clinical-critical'
              }`}
              aria-hidden="true"
            />
            MEDIQR TRIAGE
          </span>
          <span className={isNight ? 'text-glacier/80' : 'text-text-secondary'}>
            {passStatus === 'active' ? '0.4s READ' : '404 REVOKED'}
          </span>
        </div>

        <div className="p-4 min-h-[344px] flex flex-col justify-between">
          {passStatus === 'active' ? (
            <motion.div
              key="active-triage"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={prefersReducedMotion ? { duration: 0 } : SPRINGS.tactileCard}
              className="space-y-3.5"
            >
              <div
                className={`rounded-2xl p-3.5 border flex items-center justify-between gap-3 ${
                  isNight
                    ? 'bg-[#14264C]/70 border-glacier/15'
                    : 'bg-white border-[#101E3C]/[0.08]'
                }`}
              >
                <div className="min-w-0">
                  <div className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-royal-500">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Verified &bull; Dr. K. Rao</span>
                  </div>
                  <p className="font-display text-lg font-bold leading-tight mt-0.5 truncate">
                    Aarav Sharma
                  </p>
                  <p className={`text-xs ${isNight ? 'text-glacier/80' : 'text-text-secondary'}`}>
                    Age 34 &bull; MQR-204-BLR
                  </p>
                </div>
                <div className="shrink-0 rounded-xl bg-[#FFF1F4] border-2 border-clinical-critical px-3 py-1.5 text-center">
                  <span className="block font-mono text-[9px] font-bold uppercase text-clinical-critical-text">
                    Blood
                  </span>
                  <span className="block font-mono text-xl font-extrabold text-clinical-critical leading-none">
                    O+
                  </span>
                </div>
              </div>

              <div className="rounded-2xl bg-[#FFF1F4] border-2 border-clinical-critical p-3.5 space-y-2 text-navy">
                <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-clinical-critical-text">
                  <AlertOctagon className="h-4 w-4 text-clinical-critical shrink-0" aria-hidden="true" />
                  <span>Critical Allergies</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <span className="rounded-lg bg-clinical-critical px-2.5 py-1 font-mono text-xs font-bold text-white">
                    Penicillin &mdash; Anaphylaxis
                  </span>
                  <span className="rounded-lg bg-clinical-critical px-2.5 py-1 font-mono text-xs font-bold text-white">
                    Latex
                  </span>
                </div>
              </div>

              <div
                className={`rounded-2xl p-3 border text-xs flex items-center justify-between gap-2 ${
                  isNight
                    ? 'bg-[#14264C]/70 border-glacier/15'
                    : 'bg-white border-[#101E3C]/[0.08]'
                }`}
              >
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <Pill className="h-3.5 w-3.5 text-royal-500" aria-hidden="true" />
                  <span>EpiPen Auto-Injector 0.3 mg</span>
                </span>
                <span className={`font-mono text-[10px] ${isNight ? 'text-glacier/80' : 'text-text-secondary'}`}>
                  Verified 2d ago
                </span>
              </div>

              <div className="min-h-[56px] w-full rounded-xl bg-clinical-critical px-4 flex items-center justify-center gap-2 text-white font-mono text-sm font-bold shadow-sm">
                <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Call ICE &mdash; +91 XXXXX 43210</span>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="revoked-triage"
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={prefersReducedMotion ? { duration: 0 } : SPRINGS.tactileCard}
              className="my-auto py-8 text-center space-y-4"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF1F4] border border-clinical-critical/35 text-clinical-critical">
                <ShieldOff className="h-7 w-7" aria-hidden="true" />
              </div>
              <div className="space-y-1.5 px-2">
                <span className="inline-block rounded-md bg-[#FFF1F4] border border-clinical-critical/30 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-clinical-critical-text">
                  Kill-Switch Activated
                </span>
                <h3 className="font-display text-lg font-bold leading-snug text-balance">
                  Token Revoked by Patient &mdash; Access Terminated
                </h3>
                <p className={`text-xs leading-relaxed ${isNight ? 'text-glacier/80' : 'text-text-body-secondary'}`}>
                  This printed pass is permanently invalidated. Zero medical or personal records are returned.
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
