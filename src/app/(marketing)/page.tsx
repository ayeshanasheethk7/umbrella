'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ShieldAlert,
  QrCode,
  UserCheck,
  Stethoscope,
  ArrowRight,
  Search,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { InteractiveIdShowcase } from '@/components/home/interactive-id-showcase';
import { HowItWorks } from '@/components/home/how-it-works';
import { SafetyHighlights } from '@/components/home/safety-highlights';

export default function HomePage() {
  const router = useRouter();
  const [tokenInput, setTokenInput] = useState('');
  const [tokenError, setTokenError] = useState('');

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = tokenInput.trim();
    if (!trimmed) {
      setTokenError('Please enter a QR token UUID or scan a MediQR code.');
      return;
    }

    if (/^(?:UMB|MQR)-[A-Z0-9]+/i.test(trimmed)) {
      setTokenError(
        'Patient codes (MQR-... / UMB-...) are restricted to licensed physicians in the Doctor Portal. Roadside lookup requires the QR token UUID.'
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

    setTokenError('Please enter a valid 36-character QR token UUID or paste a MediQR triage URL.');
  };

  return (
    <div className="flex flex-col items-center">
      {/* Editorial Split Hero */}
      <section className="w-full max-w-6xl px-4 sm:px-6 pt-14 pb-20 md:pt-24 md:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-surface border border-black/10 px-4 py-1.5 text-xs font-semibold text-text-primary shadow-xs">
              <ShieldAlert className="h-4 w-4 text-clinical-critical" aria-hidden="true" />
              <span>Zero-Login Emergency Roadside Triage</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] text-text-primary leading-[1.06]">
              Life-saving medical details when seconds count.
            </h1>

            <p className="text-lg text-text-body-secondary max-w-xl leading-relaxed">
              MediQR equips first responders with verified allergies, blood group, active medications, and
              one-tap emergency calling from a single QR scan — with zero login barrier and zero residential address exposure.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <Link href="/signup?role=patient">
                <Button variant="primary" size="lg" className="w-full sm:w-auto">
                  Create Your MediQR ID
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Button>
              </Link>
              <Link href="/portal/doctor">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  Physician Portal
                </Button>
              </Link>
            </div>

            {/* First Responder Direct Lookup */}
            <div
              id="emergency-lookup"
              className="mt-6 rounded-[20px] bg-surface border border-black/10 p-5 shadow-ceiling max-w-xl"
            >
              <form onSubmit={handleLookup} className="space-y-3" noValidate>
                <div className="flex items-center gap-2">
                  <QrCode className="h-4 w-4 text-clinical-critical" aria-hidden="true" />
                  <span className="text-sm font-semibold text-text-primary">
                    First Responder Direct Token Lookup
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <div className="flex-1">
                    <Input
                      id="emergency-token"
                      aria-label="Emergency QR token UUID"
                      placeholder="Paste QR token UUID or triage URL..."
                      value={tokenInput}
                      onChange={(e) => {
                        setTokenInput(e.target.value);
                        if (tokenError) setTokenError('');
                      }}
                      error={tokenError}
                    />
                  </div>
                  <Button
                    type="submit"
                    variant="destructive"
                    size="default"
                    className="font-bold shrink-0"
                  >
                    <Search className="h-4 w-4 mr-1.5" aria-hidden="true" />
                    Access Triage
                  </Button>
                </div>
                <p className="text-xs text-text-body-secondary">
                  Reads strictly through security-definer RPC with zero authentication required.
                </p>
              </form>
            </div>
          </div>

          <div className="lg:col-span-5">
            <InteractiveIdShowcase />
          </div>
        </div>
      </section>

      {/* Clinical Continuity 3-Step Flow */}
      <HowItWorks />

      {/* Two Dedicated Healthcare Surfaces */}
      <section className="w-full py-24 md:py-28 border-t border-black/5 bg-surface/50">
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
            <Card className="flex flex-col justify-between">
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
                    <Button variant="primary" size="lg" className="w-full">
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

            <Card className="flex flex-col justify-between">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-clinical-critical/10 text-clinical-critical mb-4">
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
                    <CheckCircle2 className="h-4 w-4 text-clinical-critical shrink-0" aria-hidden="true" />
                    <span>Instant lookup by patient code, QR token, phone, or name</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-clinical-critical shrink-0" aria-hidden="true" />
                    <span>Persistent read-only safety banner preventing chart errors</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-clinical-critical shrink-0" aria-hidden="true" />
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

      {/* Dark Obsidian Security Showcase */}
      <SafetyHighlights />
    </div>
  );
}
