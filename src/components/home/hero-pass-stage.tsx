'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, useReducedMotion } from 'framer-motion';
import { QrCode, Search, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { SPRINGS } from '@/lib/motion';
import { HeroCr80Pass } from './hero-cr80-pass';

/**
 * Right-column Hero Product Showcase + Live Responder Token Lookup (Section 1).
 * Tab 1 (default): 3D Flippable CR80 Medical Pass.
 * Tab 2: Live zero-login emergency token lookup preserving exact UUID/hex/URL routing.
 */
export function HeroPassStage() {
  const router = useRouter();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeTab, setActiveTab] = useState<'pass' | 'lookup'>('pass');
  const [tokenInput, setTokenInput] = useState('');
  const [tokenError, setTokenError] = useState('');

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === '#emergency-lookup') {
        setActiveTab('lookup');
      }
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = tokenInput.trim();
    if (!trimmed) {
      setTokenError('Please enter a MediQR token or scan a pass QR code.');
      return;
    }

    if (/^(?:UMB|MQR)-[A-Z0-9]+/i.test(trimmed)) {
      setTokenError(
        'Short pass IDs are restricted to verified clinicians in the Physician Portal. Roadside lookup requires the QR token or full triage URL.'
      );
      return;
    }

    const uuidMatch = trimmed.match(
      /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i
    );
    if (uuidMatch) {
      router.push(`/emergency/${uuidMatch[0].toLowerCase()}`);
      return;
    }

    const hex32Match = trimmed.match(/[0-9a-f]{32}/i);
    if (hex32Match) {
      const h = hex32Match[0].toLowerCase();
      const formatted = `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
      router.push(`/emergency/${formatted}`);
      return;
    }

    setTokenError('Please enter a valid 36-character emergency token or paste a MediQR triage URL.');
  };

  const tabs = [
    { id: 'pass' as const, label: 'Interactive Pass Preview', shortLabel: 'Pass Preview', icon: CreditCard },
    { id: 'lookup' as const, label: 'Responder Token Lookup', shortLabel: 'Token Lookup', icon: QrCode, live: true },
  ];

  return (
    <div id="emergency-lookup" className="w-full space-y-5 scroll-mt-24">
      {/* Segmented Toggle */}
      <div className="flex justify-center lg:justify-start">
        <div
          role="tablist"
          aria-label="Hero preview mode"
          className="grid grid-cols-2 w-full sm:inline-flex sm:w-auto items-center rounded-xl bg-[#F1F5F9] border border-slate-900/[0.08] p-1 gap-1"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`relative z-10 inline-flex min-h-[44px] items-center justify-center gap-1.5 sm:gap-2 rounded-[10px] px-2.5 sm:px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] ${
                  isActive ? 'text-[#0F172A]' : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="hero-stage-pill"
                    transition={prefersReducedMotion ? { duration: 0 } : SPRINGS.tabPill}
                    className="absolute inset-0 -z-10 rounded-[10px] bg-white shadow-[0_1px_3px_rgba(15,23,42,0.08),0_0_0_1px_rgba(15,23,42,0.05)]"
                  />
                )}
                <Icon className="h-3.5 w-3.5 text-[#0D9488] shrink-0" aria-hidden="true" />
                <span className="sm:hidden">{tab.shortLabel}</span>
                <span className="hidden sm:inline">{tab.label}</span>
                {tab.live && (
                  <span className="inline-flex h-2 w-2 rounded-full bg-[#10B981] shrink-0" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'pass' ? (
        <div className="rounded-[20px] bg-white/80 backdrop-blur-md border border-slate-900/[0.08] shadow-ceiling p-5 sm:p-6">
          <HeroCr80Pass />
        </div>
      ) : (
        <div className="rounded-[20px] bg-white border border-slate-900/[0.08] shadow-ceiling p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between gap-2 border-b border-slate-900/[0.07] pb-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F0FDFA] border border-[#0D9488]/20 text-[#0D9488]">
                <QrCode className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display text-base font-bold text-[#0F172A] leading-tight">
                  Responder Token Lookup
                </h2>
                <p className="text-xs text-[#64748B]">Instant read-only roadside triage</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 border border-emerald-500/25 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-700 shrink-0">
              <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />
              LIVE READY
            </span>
          </div>

          <form onSubmit={handleLookup} className="space-y-4" noValidate>
            <Input
              id="emergency-token"
              label="Emergency Token or Triage URL"
              placeholder="Paste QR token or https://mediqr-id.vercel.app/emergency/..."
              value={tokenInput}
              onChange={(e) => {
                setTokenInput(e.target.value);
                if (tokenError) setTokenError('');
              }}
              error={tokenError}
            />

            <Button type="submit" variant="primary" size="lg" className="w-full rounded-xl font-semibold">
              <Search className="h-4 w-4 mr-2" aria-hidden="true" />
              Access Triage
            </Button>
          </form>

          <p className="text-xs text-[#64748B] leading-relaxed">
            Enter a MediQR token or triage URL for instant read-only emergency access. No login or app install required.
          </p>
        </div>
      )}
    </div>
  );
}
