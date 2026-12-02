'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import { ShieldCheck, Phone, RotateCw, ExternalLink, AlertOctagon } from 'lucide-react';
import { appleSpring } from '@/lib/motion';
import { buildEmergencyUrl } from '@/lib/utils';

const DEMO_TRIAGE_TOKEN = '11111111-1111-1111-1111-111111111111';

/**
 * Interactive Apple Wallet-style 3D-tilting MediQR Emergency ID showcase (SPEC 6.1)
 * Uses strictly synthetic demo data (N9) and excludes residential address/dependents (N1).
 */
export function InteractiveIdShowcase() {
  const prefersReducedMotion = useReducedMotion();
  const [side, setSide] = useState<'front' | 'back'>('front');
  const [origin, setOrigin] = useState('');

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const tiltSpring = { stiffness: 120, damping: 20, mass: 1 };
  const rotateX = useSpring(useTransform(mouseY, [-150, 150], [7, -7]), tiltSpring);
  const rotateY = useSpring(useTransform(mouseX, [-200, 200], [-8, 8]), tiltSpring);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const demoUrl = origin ? buildEmergencyUrl(origin, DEMO_TRIAGE_TOKEN) : `/emergency/${DEMO_TRIAGE_TOKEN}`;

  return (
    <div className="w-full max-w-md mx-auto space-y-4">
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="[perspective:1100px]"
      >
        <motion.div
          style={prefersReducedMotion ? undefined : { rotateX, rotateY }}
          transition={appleSpring}
          className="rounded-[22px] bg-surface border border-black/10 shadow-ceiling overflow-hidden"
        >
          {side === 'front' ? (
            <div>
              <div className="bg-clinical-critical text-white px-5 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-white" aria-hidden="true" />
                  <span className="text-xs font-bold tracking-wider uppercase">Emergency Medical ID</span>
                </div>
                <span className="text-[11px] font-semibold tracking-wider uppercase opacity-95">
                  MediQR Pass
                </span>
              </div>

              <div className="p-5 flex items-center justify-between gap-4">
                <div className="space-y-3 min-w-0 flex-1">
                  <div>
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-clinical-verified/12 border border-clinical-verified/30 px-2.5 py-0.5 text-[11px] font-semibold text-clinical-verified-text mb-1.5">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Physician Verified</span>
                    </div>
                    <h3 className="text-xl font-bold tracking-tight text-text-primary truncate">
                      Alex Morgan
                    </h3>
                    <p className="text-xs font-mono text-text-body-secondary">
                      MQR-ALX001 &bull; Age 34
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <div className="rounded-xl border-2 border-clinical-critical bg-[#fff5f5] px-3 py-1 text-center">
                      <span className="block text-[9px] font-bold uppercase text-clinical-critical-text">
                        Blood
                      </span>
                      <span className="block text-lg font-extrabold text-clinical-critical leading-tight">
                        O+
                      </span>
                    </div>

                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-clinical-critical-text">
                        <AlertOctagon className="h-3 w-3 shrink-0" aria-hidden="true" />
                        <span>Allergies</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        <span className="px-2 py-0.5 rounded-md bg-clinical-critical text-white text-[11px] font-bold">
                          Penicillin
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-clinical-critical text-white text-[11px] font-bold">
                          Peanuts
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="shrink-0 flex flex-col items-center">
                  <div className="p-2 rounded-xl border border-black/10 bg-white">
                    <QRCodeSVG
                      value={demoUrl}
                      size={92}
                      level="Q"
                      fgColor="rgb(0, 0, 0)"
                      bgColor="rgb(255, 255, 255)"
                      marginSize={2}
                    />
                  </div>
                  <span className="text-[10px] text-text-body-secondary mt-1.5 font-medium">
                    Scan without login
                  </span>
                </div>
              </div>

              <div className="bg-canvas px-5 py-2.5 border-t border-black/5 flex items-center justify-between text-[11px] text-text-body-secondary">
                <span>Zero address or dependent leaks</span>
                <span className="font-semibold text-clinical-verified-text">CR80 Print Ready</span>
              </div>
            </div>
          ) : (
            <div>
              <div className="bg-text-primary text-surface px-5 py-3 flex items-center justify-between">
                <span className="text-xs font-bold tracking-wider uppercase">In Case of Emergency</span>
                <span className="text-[11px] font-semibold tracking-wider uppercase opacity-80">
                  First Responder
                </span>
              </div>

              <div className="p-5 space-y-4">
                <div className="rounded-xl bg-canvas border border-black/5 p-3.5 space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-text-body-secondary">
                    Primary Emergency Contact
                  </span>
                  <p className="text-base font-bold text-text-primary">
                    Taylor Morgan <span className="text-xs font-medium text-text-body-secondary">(Sibling)</span>
                  </p>
                  <p className="inline-flex items-center gap-1.5 text-sm font-mono font-semibold text-accent-action">
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>+1-555-0102</span>
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-text-body-secondary">
                    Public Roadside Triage Endpoint
                  </span>
                  <p className="text-[11px] font-mono text-text-primary break-all bg-canvas rounded-lg p-2 border border-black/5">
                    {demoUrl}
                  </p>
                </div>
              </div>

              <div className="bg-canvas px-5 py-2.5 border-t border-black/5 text-[11px] text-text-body-secondary">
                Certified MediQR Pass &bull; Synthetic Demo Preview
              </div>
            </div>
          )}
        </motion.div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <button
          type="button"
          onClick={() => setSide((prev) => (prev === 'front' ? 'back' : 'front'))}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-surface border border-black/10 px-4 text-xs font-semibold text-text-primary hover:bg-canvas transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-action"
        >
          <RotateCw className="h-3.5 w-3.5 text-accent-action" aria-hidden="true" />
          <span>Flip Card ({side === 'front' ? 'Back' : 'Front'})</span>
        </button>

        <Link
          href={`/emergency/${DEMO_TRIAGE_TOKEN}`}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 text-xs font-semibold text-accent-action hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-action"
        >
          <span>Preview Live Demo Triage</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
