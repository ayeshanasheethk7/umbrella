import React from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { LogOut, User, Stethoscope } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { formatDoctorName } from '@/lib/utils';
import { inter, ibmPlexMono } from '@/lib/fonts';
import { BrandLogo } from './brand-logo';
import { MotionProvider } from './motion-provider';

async function handleLogout() {
  'use server';
  const supabase = createClient();
  await supabase.auth.signOut();
  redirect('/login');
}

/**
 * Shared application shell (glass header, nav, footer, MotionConfig)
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
    <div className={`${inter.variable} ${ibmPlexMono.variable} mediqr-grid-bg min-h-screen flex flex-col font-sans text-text-primary`}>
      <header className="sticky top-0 z-40 w-full px-3 sm:px-5 pt-3">
        <div className="mx-auto max-w-6xl rounded-2xl border border-[#101F3F]/15 bg-white/90 backdrop-blur-xl shadow-[0_4px_20px_rgba(16,31,63,0.08)] overflow-hidden">
          <div className="flex h-16 items-center justify-between px-4 sm:px-5">
            <Link
              href="/"
              className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-action"
              aria-label="MediQR Emergency Medical ID - Home"
            >
              <BrandLogo />
            </Link>

            <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 text-sm font-medium">
              <Link
                href="/#emergency-lookup"
                className="text-text-body-secondary hover:text-text-primary transition-colors"
              >
                Emergency Lookup
              </Link>
              <Link
                href="/portal/patient"
                className="text-text-body-secondary hover:text-text-primary transition-colors"
              >
                Patient Portal
              </Link>
              <Link
                href="/portal/doctor"
                className="text-text-body-secondary hover:text-text-primary transition-colors"
              >
                Doctor Portal
              </Link>
            </nav>

            <div className="flex items-center gap-3">
              {user && account ? (
                <div className="flex items-center gap-3">
                  <div className="hidden sm:flex flex-col items-end text-right">
                    <span className="text-sm font-semibold text-text-primary leading-tight">
                      {displayName}
                    </span>
                    <span className="text-[11px] font-medium text-text-body-secondary flex items-center gap-1">
                      {account.role === 'doctor' ? (
                        <>
                          <Stethoscope className="h-3 w-3 text-accent-action" aria-hidden="true" />
                          <span>
                            Physician {account.doctor_status === 'approved' ? '(Verified)' : '(Pending)'}
                          </span>
                        </>
                      ) : (
                        <>
                          <User className="h-3 w-3 text-text-body-secondary" aria-hidden="true" />
                          <span>Patient</span>
                        </>
                      )}
                    </span>
                  </div>

                  <form action={handleLogout}>
                    <button
                      type="submit"
                      className="inline-flex h-[44px] min-h-[44px] items-center gap-1.5 rounded-full ios-glass-pill px-4 text-xs font-semibold text-text-primary hover:bg-white active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-action"
                      aria-label="Sign out of MediQR"
                    >
                      <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Sign Out</span>
                    </button>
                  </form>
                </div>
              ) : (
                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    href="/login"
                    className="inline-flex h-[44px] min-h-[44px] items-center justify-center rounded-full ios-glass-pill px-3.5 sm:px-4 text-xs font-semibold text-text-primary hover:bg-white active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-action"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/signup"
                    className="inline-flex h-[44px] min-h-[44px] items-center justify-center rounded-full bg-navy px-3.5 sm:px-5 text-xs font-semibold text-white hover:bg-[#182E5C] active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-action shadow-[0_2px_10px_rgba(16,31,63,0.22)]"
                  >
                    <span className="sm:hidden">Get ID</span>
                    <span className="hidden sm:inline">Get MediQR ID</span>
                  </Link>
                </div>
              )}
            </div>
          </div>

          <nav
            aria-label="Mobile navigation"
            className="flex md:hidden items-center justify-around border-t border-[#101F3F]/10 bg-white/70 px-4 py-1 text-xs font-medium text-text-body-secondary"
          >
            <Link
              href="/#emergency-lookup"
              className="inline-flex h-[44px] min-h-[44px] items-center px-2 hover:text-text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-action"
            >
              Emergency
            </Link>
            <Link
              href="/portal/patient"
              className="inline-flex h-[44px] min-h-[44px] items-center px-2 hover:text-text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-action"
            >
              Patient Portal
            </Link>
            <Link
              href="/portal/doctor"
              className="inline-flex h-[44px] min-h-[44px] items-center px-2 hover:text-text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-action"
            >
              Doctor Portal
            </Link>
          </nav>
        </div>
      </header>

      <MotionProvider>
        <div id="main-content" className="flex-1">
          {children}
        </div>
      </MotionProvider>

      <footer className="w-full border-t border-[#101F3F]/10 bg-white/85 backdrop-blur-md py-8 text-center text-xs text-text-body-secondary">
        <div className="mx-auto max-w-6xl px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-text-primary font-semibold">
            <BrandLogo size="sm" showSubtitle={false} />
            <span className="text-text-body-secondary font-normal">
              Roadside Emergency Triage Platform
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <span>Zero-Login Emergency Route</span>
            <span>Postgres RLS Enforced</span>
            <span>Whitelisted RPC Data Only</span>
          </div>
          <div className="text-text-body-secondary">
            &copy; {new Date().getFullYear()} MediQR Health. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
