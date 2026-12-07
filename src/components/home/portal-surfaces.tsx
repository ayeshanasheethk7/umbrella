import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check, RefreshCw, ShieldAlert, ShieldCheck } from 'lucide-react';

/**
 * Section 3: Two Dedicated Clinical Surfaces (Patient vs. Physician Bento).
 * Keeps the Patient <-> Physician portal bridge prominent with jargon-free copy and text-balance headings.
 */
export function PortalSurfaces() {
  return (
    <section className="w-full py-20 lg:py-28 border-t border-slate-900/[0.07]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-14">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#0D9488]">
            Dedicated Surfaces
          </p>
          <h2
            style={{ fontSize: 'clamp(1.875rem, 3vw, 2.5rem)' }}
            className="mt-2.5 font-display font-bold tracking-[-0.025em] leading-[1.14] text-[#0F172A] text-balance max-w-[22ch] mx-auto"
          >
            Built for patients in daily life and clinicians under pressure.
          </h2>
          <p className="mt-3.5 text-[15px] leading-[1.6] text-[#475569] text-balance">
            Separate, purpose-built portals keep patient records effortless to maintain and clinically reliable at the point of care.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Card 1: Patient Portal */}
          <article className="h-full flex flex-col justify-between rounded-[20px] bg-white border border-slate-900/[0.08] shadow-ceiling p-6 sm:p-8">
            <div>
              {/* Top Inset Studio Preview */}
              <div className="rounded-xl bg-[#F8FAFC] border border-slate-200/70 p-4 mb-6 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#0F172A]">
                    Emergency QR Studio
                  </span>
                  <span className="rounded-md bg-[#F0FDFA] border border-[#0D9488]/25 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#0F766E]">
                    Error Correction Q
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg bg-white border border-slate-200 px-2.5 py-1 font-mono text-[11px] font-medium text-[#0F172A]">
                    300 DPI CR80
                  </span>
                  <span className="rounded-lg bg-white border border-slate-200 px-2.5 py-1 font-mono text-[11px] font-medium text-[#0F172A]">
                    1080px Lock Screen
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#FFF1F2] border border-[#F43F5E]/30 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#BE123C]">
                    <RefreshCw className="h-3 w-3" aria-hidden="true" />
                    Revoke &amp; Rotate QR
                  </span>
                </div>
              </div>

              <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#0F172A]">
                Patient Portal
              </h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-[#475569] text-pretty">
                Generate your official MediQR pass, keep emergency contacts current, and manage your self-reported health baseline.
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-[#475569]">
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-[#0D9488] shrink-0 mt-0.5" strokeWidth={2.2} aria-hidden="true" />
                  <span>High-resilience QR pass engineered to scan even when scratched or wet</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-[#0D9488] shrink-0 mt-0.5" strokeWidth={2.2} aria-hidden="true" />
                  <span>Print-ready CR80 wallet card and mobile lock-screen exports</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-[#0D9488] shrink-0 mt-0.5" strokeWidth={2.2} aria-hidden="true" />
                  <span>One-tap QR kill-switch to instantly revoke a lost or stolen card</span>
                </li>
              </ul>
            </div>

            <div className="pt-7 flex flex-col sm:flex-row gap-3">
              <Link
                href="/portal/patient"
                className="flex-1 inline-flex h-11 min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-5 text-sm font-semibold text-white hover:bg-slate-800 active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488]"
              >
                <span>Open Patient Portal</span>
                <ArrowRight className="h-4 w-4 text-[#14B8A6]" aria-hidden="true" />
              </Link>
              <Link
                href="/signup?role=patient"
                className="flex-1 inline-flex h-11 min-h-[44px] items-center justify-center rounded-xl bg-white border border-slate-200 px-5 text-sm font-semibold text-[#0F172A] hover:border-[#0D9488]/40 hover:text-[#0F766E] active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488]"
              >
                Create MediQR ID
              </Link>
            </div>
          </article>

          {/* Card 2: Physician Clinical Portal */}
          <article className="h-full flex flex-col justify-between rounded-[20px] bg-white border border-slate-900/[0.08] shadow-ceiling p-6 sm:p-8">
            <div>
              {/* Top Inset Clinical Safety Banner Preview */}
              <div className="rounded-xl bg-[#F0FDFA]/60 border border-[#0D9488]/20 p-4 mb-6 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#BE123C]">
                    <ShieldAlert className="h-3.5 w-3.5 text-[#F43F5E]" aria-hidden="true" />
                    Persistent Allergy Alert: Penicillin
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[#0F766E]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
                    Audit Trail Active
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg bg-white border border-[#0D9488]/20 px-2.5 py-1 font-mono text-[11px] font-medium text-[#0F172A]">
                    Verified Sign-Off Queue
                  </span>
                  <span className="rounded-lg bg-white border border-[#0D9488]/20 px-2.5 py-1 font-mono text-[11px] font-medium text-[#0F766E]">
                    Clinician Counter-Signed
                  </span>
                </div>
              </div>

              <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#0F172A]">
                Physician Clinical Portal
              </h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-[#475569] text-pretty">
                Authorized clinician workspace with multi-modal patient lookup, a persistent safety banner, and verified sign-offs.
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-[#475569]">
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-[#0D9488] shrink-0 mt-0.5" strokeWidth={2.2} aria-hidden="true" />
                  <span>Instant multi-modal patient lookup via QR scan or token ID</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-[#0D9488] shrink-0 mt-0.5" strokeWidth={2.2} aria-hidden="true" />
                  <span>Persistent critical safety banner for allergies, blood type, and active notes</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-[#0D9488] shrink-0 mt-0.5" strokeWidth={2.2} aria-hidden="true" />
                  <span>Conflict-safe record updates with verified physician counter-signing</span>
                </li>
              </ul>
            </div>

            <div className="pt-7 flex flex-col sm:flex-row gap-3">
              <Link
                href="/portal/doctor"
                className="flex-1 inline-flex h-11 min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-5 text-sm font-semibold text-white hover:bg-[#0F766E] active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488]"
              >
                <span>Open Physician Portal</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/signup?role=doctor"
                className="flex-1 inline-flex h-11 min-h-[44px] items-center justify-center rounded-xl bg-white border border-slate-200 px-5 text-sm font-semibold text-[#0F172A] hover:border-[#0D9488]/40 hover:text-[#0F766E] active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488]"
              >
                Physician Onboarding
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
