'use client';

import React from 'react';
import Link from 'next/link';
import { AlertOctagon, Phone, RefreshCw } from 'lucide-react';

/**
 * Pure CSS error boundary for /emergency/[token] (zero framer-motion per D13).
 */
export default function EmergencyError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-canvas text-text-primary flex flex-col justify-between p-4">
      <main id="main-content" className="max-w-md mx-auto w-full pt-16 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-clinical-critical/10 border border-clinical-critical/30 text-clinical-critical flex items-center justify-center mx-auto">
          <AlertOctagon className="w-10 h-10 shrink-0" aria-hidden="true" />
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-extrabold tracking-tight text-text-primary">
            Unable to Load Triage Record
          </h1>
          <p className="text-sm text-text-body-secondary leading-relaxed">
            A temporary network issue interrupted loading this emergency medical ID.
          </p>
        </div>

        <div className="rounded-[20px] border-2 border-clinical-critical bg-surface p-5 text-left space-y-4">
          <p className="text-xs font-bold uppercase tracking-wider text-clinical-critical-text">
            Immediate Assistance
          </p>
          <a
            href="tel:112"
            className="w-full min-h-[56px] bg-clinical-critical hover:bg-clinical-critical-hover active:scale-[0.98] text-white font-extrabold rounded-2xl flex items-center justify-center gap-3 text-base transition-transform select-none"
            aria-label="Call 112 Emergency Services Immediately"
          >
            <Phone className="w-5 h-5 shrink-0 fill-current" aria-hidden="true" />
            <span>Call 112 / Emergency Services</span>
          </a>
          <button
            type="button"
            onClick={reset}
            className="w-full min-h-[44px] rounded-xl border border-black/10 bg-canvas text-sm font-semibold text-text-primary flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
          >
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            <span>Retry Loading Record</span>
          </button>
        </div>
      </main>

      <footer className="max-w-md mx-auto w-full pb-8 text-center">
        <Link href="/" className="text-xs font-semibold text-accent-action hover:underline">
          Return to MediQR Home
        </Link>
      </footer>
    </div>
  );
}
