import React from 'react';
import Link from 'next/link';
import { UserCheck, Stethoscope, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

export function PortalSurfaces() {
  return (
    <section className="w-full py-24 md:py-28 border-t border-[#101F3F]/10 bg-white/55 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-text-primary">
            Two Dedicated Healthcare Surfaces
          </h2>
          <p className="mt-3 text-base text-text-body-secondary">
            Built with Postgres Row Level Security, verified physician auditing, and strict patient privacy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="flex flex-col justify-between bg-white/95">
            <CardHeader>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-action/10 text-accent-action mb-4">
                <UserCheck className="h-6 w-6" aria-hidden="true" />
              </div>
              <CardTitle className="text-2xl font-bold text-text-primary">
                Patient Portal
              </CardTitle>
              <CardDescription className="mt-2">
                Generate your official MediQR card, manage emergency contacts and dependents, and submit your
                self-reported health baseline.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5 pt-2">
              <ul className="space-y-2.5 text-sm text-text-body-secondary">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-accent-action shrink-0" aria-hidden="true" />
                  <span>High-resolution QR Studio with Level Q error correction</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-accent-action shrink-0" aria-hidden="true" />
                  <span>Printable 300 DPI CR80 wallet ID card and 1080px PNG</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-accent-action shrink-0" aria-hidden="true" />
                  <span>One-tap QR token rotation for lost physical cards</span>
                </li>
              </ul>
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <Link href="/portal/patient" className="flex-1">
                  <Button variant="navy" size="lg" className="w-full">
                    Open Patient Portal
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Button>
                </Link>
                <Link href="/signup?role=patient" className="flex-1">
                  <Button variant="secondary" size="lg" className="w-full">
                    Create ID
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card className="flex flex-col justify-between bg-white/95">
            <CardHeader>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy/10 text-navy mb-4">
                <Stethoscope className="h-6 w-6" aria-hidden="true" />
              </div>
              <CardTitle className="text-2xl font-bold text-text-primary">
                Doctor Clinical Portal
              </CardTitle>
              <CardDescription className="mt-2">
                Authorized physician workspace with multi-modal patient search, persistent safety banner, and
                trigger-stamped clinical verification.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5 pt-2">
              <ul className="space-y-2.5 text-sm text-text-body-secondary">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-accent-action shrink-0" aria-hidden="true" />
                  <span>Instant lookup by patient code, QR token, phone, or name</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-accent-action shrink-0" aria-hidden="true" />
                  <span>Persistent read-only safety banner preventing chart errors</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-accent-action shrink-0" aria-hidden="true" />
                  <span>Optimistic concurrency control &amp; appointment tracking</span>
                </li>
              </ul>
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <Link href="/portal/doctor" className="flex-1">
                  <Button variant="primary" size="lg" className="w-full">
                    Open Doctor Portal
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Button>
                </Link>
                <Link href="/signup?role=doctor" className="flex-1">
                  <Button variant="secondary" size="lg" className="w-full">
                    Physician Onboarding
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
