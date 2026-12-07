import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BrandLogo } from './brand-logo';

/**
 * Structured 2-row Clinical Footer (Section 6).
 * Jargon-free consumer messaging with operational status and direct portal navigation.
 */
export function AppFooter() {
  return (
    <footer className="w-full border-t border-slate-900/[0.08] bg-[#F8FAFC] py-12 text-sm text-[#475569]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 space-y-10">
        {/* Top Row: 4-Column Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              href="/"
              className="inline-block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488]"
              aria-label="MediQR Home"
            >
              <BrandLogo size="sm" showSubtitle={true} />
            </Link>
            <p className="text-sm text-[#475569] leading-relaxed max-w-xs text-pretty">
              Clinical emergency medical ID and zero-login roadside triage platform built for patients and physicians.
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg bg-white border border-slate-900/[0.08] px-3 py-1.5 text-xs font-mono font-medium text-[#0F172A]">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
              </span>
              <span>All Systems Operational</span>
            </div>
          </div>

          {/* Platform Links */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#0F172A]">
              Platform
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/#emergency-lookup" className="hover:text-[#0D9488] transition-colors">
                  Emergency Lookup
                </Link>
              </li>
              <li>
                <Link href="/portal/patient" className="hover:text-[#0D9488] transition-colors">
                  Patient Portal
                </Link>
              </li>
              <li>
                <Link href="/portal/doctor" className="hover:text-[#0D9488] transition-colors">
                  Physician Portal
                </Link>
              </li>
              <li>
                <Link href="/#roadside-simulator" className="hover:text-[#0D9488] transition-colors">
                  Roadside Simulator
                </Link>
              </li>
            </ul>
          </div>

          {/* Trust & Security */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#0F172A]">
              Trust &amp; Security
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/#security" className="hover:text-[#0D9488] transition-colors">
                  Security Architecture
                </Link>
              </li>
              <li>
                <Link href="/#security" className="hover:text-[#0D9488] transition-colors">
                  Privacy Guarantees
                </Link>
              </li>
              <li>
                <Link href="/signup?role=doctor" className="hover:text-[#0D9488] transition-colors">
                  Physician Verification Standards
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-[#0D9488] transition-colors">
                  Account Sign In
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Action */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#0F172A]">
              Get Started
            </h3>
            <p className="text-xs text-[#64748B] leading-relaxed">
              Issue a print-ready CR80 emergency pass in minutes.
            </p>
            <Link
              href="/signup?role=patient"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#0F172A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488]"
            >
              <span>Create MediQR ID</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="border-t border-slate-900/[0.08] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#64748B]">
          <div>&copy; {new Date().getFullYear()} MediQR Health. All rights reserved.</div>
          <div className="font-mono text-[11px] tracking-[0.02em] text-[#64748B]">
            Zero-Login Emergency Route &bull; No Home Address Exposed
          </div>
        </div>
      </div>
    </footer>
  );
}
