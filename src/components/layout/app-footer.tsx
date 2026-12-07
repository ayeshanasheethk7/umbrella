import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BrandLogo } from './brand-logo';

/**
 * Pearl Footer aligned with mediqr.html aesthetic and full functional links.
 */
export function AppFooter() {
  return (
    <footer className="w-full border-t border-[#101E3C]/[0.08] bg-pearl/95 backdrop-blur-md py-12 text-sm text-text-body-secondary">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 space-y-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              href="/"
              className="inline-block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-500"
              aria-label="MediQR Home"
            >
              <BrandLogo size="sm" showSubtitle={true} />
            </Link>
            <p className="text-sm text-text-body-secondary leading-relaxed max-w-xs text-pretty">
              Clinical emergency medical ID and zero-login roadside triage built for patients and verifying physicians.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/90 border border-[#101E3C]/[0.08] px-3.5 py-1.5 text-xs font-mono font-medium text-navy shadow-xs">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-clinical-verified opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-clinical-verified" />
              </span>
              <span>All Systems Operational</span>
            </div>
          </div>

          {/* Platform Links */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-navy">
              Platform
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/#continuity" className="hover:text-royal-600 transition-colors">
                  Clinical Continuity
                </Link>
              </li>
              <li>
                <Link href="/portal/patient" className="hover:text-royal-600 transition-colors">
                  Patient Portal
                </Link>
              </li>
              <li>
                <Link href="/portal/doctor" className="hover:text-royal-600 transition-colors">
                  Physician Portal
                </Link>
              </li>
              <li>
                <Link href="/#roadside-simulator" className="hover:text-royal-600 transition-colors">
                  Roadside Simulator
                </Link>
              </li>
            </ul>
          </div>

          {/* Trust & Security */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-navy">
              Trust &amp; Security
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/#security" className="hover:text-royal-600 transition-colors">
                  Security Architecture
                </Link>
              </li>
              <li>
                <Link href="/#emergency-lookup" className="hover:text-royal-600 transition-colors">
                  Responder Token Lookup
                </Link>
              </li>
              <li>
                <Link href="/signup?role=doctor" className="hover:text-royal-600 transition-colors">
                  Physician Onboarding
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-royal-600 transition-colors">
                  Account Sign In
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Action */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-navy">
              Get Started
            </h3>
            <p className="text-xs text-text-secondary leading-relaxed">
              Issue a print-ready 300 DPI CR80 emergency pass in minutes.
            </p>
            <Link
              href="/signup?role=patient"
              className="aura-btn-primary inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[11px] px-4 py-2.5 text-xs font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-500"
            >
              <span>Create MediQR ID</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="border-t border-[#101E3C]/[0.08] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-text-secondary">
          <div>&copy; {new Date().getFullYear()} MediQR Health. All rights reserved.</div>
          <div className="font-mono text-[11px] tracking-[0.02em] text-text-secondary">
            Zero-Login Emergency Route &bull; No Residential Address Exposed
          </div>
        </div>
      </div>
    </footer>
  );
}
