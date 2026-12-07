import React from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { LogOut, User, Stethoscope } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { formatDoctorName } from '@/lib/utils';
import { plusJakartaSans, instrumentSerif, inter, jetbrainsMono } from '@/lib/fonts';
import { BrandLogo } from './brand-logo';
import { MotionProvider } from './motion-provider';
import { AppFooter } from './app-footer';
import { AuraProvider } from './aura-context';
import { LivingAuraCanvas } from './living-aura-canvas';
import { MagneticLink } from '@/components/ui/magnetic-cta';

async function handleLogout() {
  'use server';
  const supabase = createClient();
  await supabase.auth.signOut();
  redirect('/login');
}

/**
 * Shared application shell (Adaptive Living Aura™ canvas, sticky frosted Pearl header, footer, MotionConfig).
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
    <AuraProvider>
      <div
        className={`${plusJakartaSans.variable} ${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable} aura-shell-bg min-h-screen flex flex-col font-sans text-navy`}
      >
        {/* Persistent Full-Viewport Adaptive Living Aura™ Engine */}
        <LivingAuraCanvas />

        {/* Sticky Frosted Pearl Header (exact mediqr.html spec) */}
        <header className="glass-header sticky top-0 z-50 w-full">
          <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between px-5 sm:px-8">
            <Link
              href="/"
              className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-500"
              aria-label="MediQR Emergency Medical ID - Home"
            >
              <BrandLogo />
            </Link>

            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-8 text-[0.875rem] font-medium text-text-body-secondary"
            >
              <Link href="/#continuity" className="hover:text-royal-600 transition-colors py-1">
                Continuity
              </Link>
              <Link href="/#portals" className="hover:text-royal-600 transition-colors py-1">
                Portals
              </Link>
              <Link href="/portal/patient" className="hover:text-royal-600 transition-colors py-1">
                Patient Portal
              </Link>
              <Link href="/portal/doctor" className="hover:text-royal-600 transition-colors py-1">
                Physician Portal
              </Link>
              <Link href="/#security" className="hover:text-royal-600 transition-colors py-1">
                Security
              </Link>
            </nav>

            <div className="flex items-center gap-3 sm:gap-4 shrink-0">
              {user && account ? (
                <div className="flex items-center gap-3">
                  <div className="hidden sm:flex flex-col items-end text-right">
                    <span className="text-sm font-semibold text-navy leading-tight">
                      {displayName}
                    </span>
                    <span className="text-[11px] font-medium text-text-body-secondary flex items-center gap-1">
                      {account.role === 'doctor' ? (
                        <>
                          <Stethoscope className="h-3 w-3 text-royal-600" aria-hidden="true" />
                          <span>
                            Physician {account.doctor_status === 'approved' ? '(Verified)' : '(Pending)'}
                          </span>
                        </>
                      ) : (
                        <>
                          <User className="h-3 w-3 text-text-secondary" aria-hidden="true" />
                          <span>Patient</span>
                        </>
                      )}
                    </span>
                  </div>

                  <form action={handleLogout}>
                    <button
                      type="submit"
                      className="inline-flex h-[44px] min-h-[44px] items-center gap-1.5 rounded-[11px] bg-white/90 border border-[#101E3C]/12 px-4 text-xs font-semibold text-navy hover:border-royal-500/35 hover:text-royal-600 active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-500"
                      aria-label="Sign out of MediQR"
                    >
                      <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Sign Out</span>
                    </button>
                  </form>
                </div>
              ) : (
                <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                  <Link
                    href="/login"
                    className="inline-flex h-[44px] min-h-[44px] items-center px-2 text-[0.875rem] font-medium text-text-body-secondary hover:text-navy transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-500 rounded-lg"
                  >
                    Sign In
                  </Link>
                  <MagneticLink
                    href="/signup"
                    variant="primary"
                    className="h-[42px] min-h-[42px] px-4 sm:px-5 text-[0.85rem]"
                  >
                    <span className="sm:hidden">Get ID</span>
                    <span className="hidden sm:inline">Get MediQR ID</span>
                  </MagneticLink>
                </div>
              )}
            </div>
          </div>

          {/* Mobile / Tablet Navigation Strip */}
          <nav
            aria-label="Mobile navigation"
            className="flex lg:hidden items-center justify-around border-t border-[#101E3C]/[0.06] bg-pearl/90 px-3 py-0.5 text-xs font-medium text-text-body-secondary"
          >
            <Link
              href="/#continuity"
              className="inline-flex h-[44px] min-h-[44px] items-center px-2 whitespace-nowrap hover:text-royal-600 transition-colors"
            >
              Continuity
            </Link>
            <Link
              href="/portal/patient"
              className="inline-flex h-[44px] min-h-[44px] items-center px-2 whitespace-nowrap hover:text-royal-600 transition-colors"
            >
              Patient
            </Link>
            <Link
              href="/portal/doctor"
              className="inline-flex h-[44px] min-h-[44px] items-center px-2 whitespace-nowrap hover:text-royal-600 transition-colors"
            >
              Physician
            </Link>
            <Link
              href="/#security"
              className="inline-flex h-[44px] min-h-[44px] items-center px-2 whitespace-nowrap hover:text-royal-600 transition-colors"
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
    </AuraProvider>
  );
}
