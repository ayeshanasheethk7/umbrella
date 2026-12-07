import React from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { LogOut, User, Stethoscope, ArrowRight } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { formatDoctorName } from '@/lib/utils';
import { plusJakartaSans, inter, jetbrainsMono } from '@/lib/fonts';
import { BrandLogo } from './brand-logo';
import { MotionProvider } from './motion-provider';
import { AppFooter } from './app-footer';

async function handleLogout() {
  'use server';
  const supabase = createClient();
  await supabase.auth.signOut();
  redirect('/login');
}

/**
 * Shared application shell (full-width sticky frosted navbar, architectural grid canvas, footer, MotionConfig).
 * Used by (marketing), (auth), and /portal/* routes; excluded from /emergency/[token] per D13.
 */
export async function AppShell({ children }: { children: React.ReactNode }) {
  let user: { id: string; email?: string } | null = null;
  let account: { full_name: string; role: string; doctor_status: string | null } | null = null;

  try {
    const supabase = createClient();
    const {
      data: { user: currentUser },
    } = await supabase.auth.getUser();

    user = currentUser;

    if (user) {
      const { data } = await supabase
        .from('accounts')
        .select('full_name, role, doctor_status')
        .eq('id', user.id)
        .single();
      account = data;
    }
  } catch {
    user = null;
    account = null;
  }

  const displayName =
    account?.role === 'doctor'
      ? formatDoctorName(account.full_name)
      : account?.full_name || user?.email || 'User';

  return (
    <div
      className={`${plusJakartaSans.variable} ${inter.variable} ${jetbrainsMono.variable} clinical-canvas-bg min-h-screen flex flex-col font-sans text-[#0F172A]`}
    >
      {/* Layer 2: Subtle Masked 24px Clinical Drafting Micro-Grid */}
      <div
        aria-hidden="true"
        className="clinical-grid-overlay fixed inset-0 z-0"
      />

      {/* Full-Width Sticky Frosted Glass Header (zero top bleed) */}
      <header className="sticky top-0 z-50 w-full bg-[#F8FAFC]/80 backdrop-blur-xl border-b border-slate-900/[0.07]">
        <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488]"
            aria-label="MediQR Emergency Medical ID - Home"
          >
            <BrandLogo />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#475569]"
          >
            <Link
              href="/#emergency-lookup"
              className="hover:text-[#0D9488] transition-colors py-1"
            >
              Emergency Lookup
            </Link>
            <Link
              href="/portal/patient"
              className="hover:text-[#0D9488] transition-colors py-1"
            >
              Patient Portal
            </Link>
            <Link
              href="/portal/doctor"
              className="hover:text-[#0D9488] transition-colors py-1"
            >
              Physician Portal
            </Link>
            <Link
              href="/#security"
              className="hover:text-[#0D9488] transition-colors py-1"
            >
              Security
            </Link>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            {user && account ? (
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex flex-col items-end text-right">
                  <span className="text-sm font-semibold text-[#0F172A] leading-tight">
                    {displayName}
                  </span>
                  <span className="text-[11px] font-medium text-[#475569] flex items-center gap-1">
                    {account.role === 'doctor' ? (
                      <>
                        <Stethoscope className="h-3 w-3 text-[#0D9488]" aria-hidden="true" />
                        <span>
                          Physician {account.doctor_status === 'approved' ? '(Verified)' : '(Pending)'}
                        </span>
                      </>
                    ) : (
                      <>
                        <User className="h-3 w-3 text-[#64748B]" aria-hidden="true" />
                        <span>Patient</span>
                      </>
                    )}
                  </span>
                </div>

                <form action={handleLogout}>
                  <button
                    type="submit"
                    className="inline-flex h-[44px] min-h-[44px] items-center gap-1.5 rounded-xl bg-white border border-slate-200 px-4 text-xs font-semibold text-[#0F172A] hover:border-slate-300 hover:bg-slate-50 active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488]"
                    aria-label="Sign out of MediQR"
                  >
                    <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Sign Out</span>
                  </button>
                </form>
              </div>
            ) : (
              <div className="flex items-center gap-2.5 shrink-0">
                <Link
                  href="/login"
                  className="inline-flex h-[44px] min-h-[44px] items-center justify-center rounded-xl bg-white border border-slate-200 px-3.5 sm:px-4 text-sm font-semibold text-[#0F172A] hover:border-slate-300 hover:bg-slate-50 active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488]"
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  className="inline-flex h-[44px] min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#0F172A] px-3.5 sm:px-4 text-sm font-semibold text-white hover:bg-slate-800 active:scale-[0.98] transition-all whitespace-nowrap shadow-[0_2px_8px_rgba(15,23,42,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488]"
                >
                  <span className="sm:hidden">Get ID</span>
                  <span className="hidden sm:inline">Get MediQR ID</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#14B8A6] hidden sm:inline" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Mobile / Tablet Navigation Strip */}
        <nav
          aria-label="Mobile navigation"
          className="flex lg:hidden items-center justify-around border-t border-slate-900/[0.06] bg-[#F8FAFC]/90 px-4 py-0.5 text-xs font-medium text-[#475569]"
        >
          <Link
            href="/#emergency-lookup"
            className="inline-flex h-[44px] min-h-[44px] items-center px-2 hover:text-[#0D9488] transition-colors"
          >
            Lookup
          </Link>
          <Link
            href="/portal/patient"
            className="inline-flex h-[44px] min-h-[44px] items-center px-2 hover:text-[#0D9488] transition-colors"
          >
            Patient Portal
          </Link>
          <Link
            href="/portal/doctor"
            className="inline-flex h-[44px] min-h-[44px] items-center px-2 hover:text-[#0D9488] transition-colors"
          >
            Physician Portal
          </Link>
          <Link
            href="/#security"
            className="inline-flex h-[44px] min-h-[44px] items-center px-2 hover:text-[#0D9488] transition-colors"
          >
            Security
          </Link>
        </nav>
      </header>

      <MotionProvider>
        <div id="main-content" className="relative z-10 flex-1">
          {children}
        </div>
      </MotionProvider>

      <div className="relative z-10">
        <AppFooter />
      </div>
    </div>
  );
}
