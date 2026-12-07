'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ExternalLink } from 'lucide-react';
import { useAuraContext } from '@/components/layout/aura-context';

const DEMO_TRIAGE_TOKEN = '11111111-1111-1111-1111-111111111111';

/**
 * Context-Aware Responder Token Lookup Bar (Hero Left Column)
 * Matches mediqr.html's frosted lookup shell + triggers Adaptive Living Aura™ Emergency Focus Mode
 * while providing real UUID, 32-hex, and pasted triage URL routing.
 */
export function HeroPassStage() {
  const router = useRouter();
  const aura = useAuraContext();
  const shellRef = useRef<HTMLFormElement | null>(null);
  const createLinkRef = useRef<HTMLAnchorElement | null>(null);

  const [tokenInput, setTokenInput] = useState('');
  const [tokenError, setTokenError] = useState('');

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = tokenInput.trim();
    if (!trimmed) {
      setTokenError('Paste an emergency QR token or MediQR triage URL to open triage.');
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

    setTokenError('Enter a valid 36-character emergency token or paste a MediQR triage URL.');
  };

  return (
    <div id="emergency-lookup" className="scroll-mt-28 space-y-3.5 max-w-[490px]">
      <form
        ref={shellRef}
        onSubmit={handleLookup}
        noValidate
        className="lookup-shell flex items-center gap-2 p-1.5 pl-3 sm:pl-4"
      >
        <label htmlFor="hero-token-input" className="sr-only">
          Emergency QR token or triage URL
        </label>
        <input
          id="hero-token-input"
          type="text"
          value={tokenInput}
          onChange={(e) => {
            setTokenInput(e.target.value);
            if (tokenError) setTokenError('');
          }}
          onFocus={() => {
            if (aura && shellRef.current) {
              aura.focusElement(shellRef.current, 'lookup');
            }
          }}
          onBlur={() => {
            aura?.clearFocus('lookup');
          }}
          placeholder="Paste QR token or URL..."
          aria-invalid={Boolean(tokenError)}
          aria-describedby={tokenError ? 'hero-token-error' : undefined}
          className="min-w-0 flex-1 border-0 bg-transparent outline-none font-mono text-xs sm:text-[0.84rem] text-navy placeholder:text-[#8BA0C2] min-h-[40px]"
        />
        <button
          type="submit"
          className="aura-btn-royal h-[42px] min-h-[42px] shrink-0 rounded-[10px] px-3.5 sm:px-[18px] font-sans text-xs sm:text-[0.84rem] font-semibold text-white whitespace-nowrap active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-500 focus-visible:ring-offset-2"
        >
          Access Triage
        </button>
      </form>

      {tokenError && (
        <p
          id="hero-token-error"
          role="alert"
          className="font-mono text-xs font-medium text-clinical-critical-text leading-relaxed px-1"
        >
          {tokenError}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.84rem] text-text-body-secondary">
        <div className="inline-flex items-center gap-2">
          <span>Need a pass?</span>
          <Link
            ref={createLinkRef}
            href="/signup?role=patient"
            onPointerEnter={() => {
              if (aura && createLinkRef.current) {
                aura.focusElement(createLinkRef.current, 'cta');
              }
            }}
            onPointerLeave={() => aura?.clearFocus('cta')}
            className="font-semibold text-navy border-b border-royal-600/30 pb-0.5 hover:border-royal-500 hover:text-royal-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-500 rounded-sm"
          >
            Create your MediQR ID &rarr;
          </Link>
        </div>

        <span className="text-navy/20 hidden sm:inline" aria-hidden="true">|</span>

        <Link
          href={`/emergency/${DEMO_TRIAGE_TOKEN}`}
          className="inline-flex items-center gap-1.5 font-mono text-[0.76rem] font-medium text-royal-600 hover:text-royal-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-500 rounded-sm"
        >
          <span>Open live demo triage</span>
          <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
