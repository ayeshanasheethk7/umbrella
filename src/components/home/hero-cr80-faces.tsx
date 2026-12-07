'use client';

import React from 'react';
import { motion, type MotionValue } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import { ShieldCheck, PhoneCall, RotateCw, AlertOctagon } from 'lucide-react';

export function HeroCr80FrontFace({
  demoUrl,
  prefersReducedMotion,
  isFlipped,
  isHovered,
  glareBg,
}: {
  demoUrl: string;
  prefersReducedMotion: boolean;
  isFlipped: boolean;
  isHovered: boolean;
  glareBg: MotionValue<string>;
}) {
  return (
    <div
      style={{
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        containerType: 'inline-size',
      }}
      className="absolute inset-0 overflow-hidden rounded-[20px] bg-white border border-slate-900/[0.08] flex flex-col justify-between"
    >
      {!prefersReducedMotion && !isFlipped && (
        <motion.div
          aria-hidden="true"
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.15, ease: 'easeOut' }}
          style={{ backgroundImage: glareBg }}
          className="pointer-events-none absolute inset-0 z-20"
        />
      )}

      {/* Subtle Teal Micro-Grid Header Bar */}
      <div
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)',
          backgroundSize: '12px 12px',
        }}
        className="relative z-10 bg-[#0D9488] px-[4.8%] py-[2.8%] flex items-center justify-between text-white"
      >
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#99F6E4]" aria-hidden="true" />
          <span
            style={{ fontSize: 'clamp(8px, 2.2cqw, 10.5px)' }}
            className="font-mono font-semibold uppercase tracking-[0.1em]"
          >
            MediQR &bull; Emergency Medical ID
          </span>
        </div>
        <span
          style={{ fontSize: 'clamp(7.5px, 2cqw, 9.5px)' }}
          className="font-mono font-medium uppercase tracking-[0.08em] text-teal-50/90"
        >
          ISO CR80
        </span>
      </div>

      {/* Card Body */}
      <div className="relative z-10 flex-1 px-[4.6%] py-[2.8%] flex flex-col justify-between gap-[2cqw] min-h-0">
        <div className="flex items-center justify-between gap-[3cqw] min-w-0">
          <div className="flex-1 min-w-0 space-y-[1.6cqw]">
            <div
              style={{ fontSize: 'clamp(7.5px, 2cqw, 9.5px)' }}
              className="inline-flex max-w-full overflow-hidden items-center gap-1 rounded-md bg-[#F0FDFA] border border-[#0D9488]/25 px-2 py-0.5 font-mono font-semibold text-[#0F766E]"
            >
              <ShieldCheck className="h-3 w-3 shrink-0 text-[#0D9488]" aria-hidden="true" />
              <span className="truncate">Physician Verified &bull; Dr. K. Rao, MD</span>
            </div>

            <p
              style={{ fontSize: 'clamp(14px, 4.6cqw, 22px)' }}
              className="font-display font-bold tracking-[-0.025em] text-[#0F172A] leading-tight truncate"
            >
              Aarav Menon
            </p>

            <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#FFF1F2] border border-[#F43F5E]/30 px-2.5 py-1">
              <span
                style={{ fontSize: 'clamp(7px, 1.8cqw, 8.5px)' }}
                className="font-mono font-semibold uppercase tracking-[0.06em] text-[#BE123C]"
              >
                Blood Type
              </span>
              <span
                style={{ fontSize: 'clamp(11px, 3cqw, 15px)' }}
                className="font-mono font-bold text-[#E11D48] leading-none"
              >
                O&minus;
              </span>
            </div>
          </div>

          {/* Deterministic Vector QR Code */}
          <div className="shrink-0 flex flex-col items-center">
            <div className="w-[19cqw] max-w-[88px] min-w-[60px] aspect-square rounded-xl bg-white border border-slate-900/10 p-1 shadow-xs flex items-center justify-center">
              <QRCodeSVG
                value={demoUrl}
                size={84}
                level="Q"
                fgColor="#0F172A"
                bgColor="#FFFFFF"
                marginSize={2}
                className="h-full w-full"
              />
            </div>
            <span
              style={{ fontSize: 'clamp(6.5px, 1.8cqw, 8.5px)' }}
              className="mt-1 font-mono font-semibold text-[#64748B] tracking-[0.04em]"
            >
              MQR-842-BLR
            </span>
          </div>
        </div>

        {/* Full-Width Critical Allergy Alert Strip (never truncates) */}
        <div className="rounded-lg bg-[#FFF1F2] border border-[#F43F5E]/30 px-2.5 py-[1.4cqw] flex items-center gap-1.5 min-w-0">
          <AlertOctagon className="h-3.5 w-3.5 shrink-0 text-[#E11D48]" aria-hidden="true" />
          <span
            style={{ fontSize: 'clamp(8px, 2.25cqw, 10.5px)' }}
            className="font-mono font-semibold text-[#BE123C] truncate"
          >
            CRITICAL ALLERGY: Penicillin &mdash; Anaphylaxis
          </span>
        </div>
      </div>

      {/* Subtle Bottom Hint */}
      <div className="relative z-10 bg-[#F8FAFC] border-t border-slate-900/[0.06] px-[4.8%] py-[2%] flex items-center justify-between text-[#64748B]">
        <span style={{ fontSize: 'clamp(8px, 2.1cqw, 10px)' }} className="font-medium">
          Click card to preview roadside triage view
        </span>
        <RotateCw className="h-3 w-3 text-[#0D9488]" aria-hidden="true" />
      </div>
    </div>
  );
}

export function HeroCr80BackFace() {
  return (
    <div
      style={{
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        transform: 'rotateY(180deg)',
        containerType: 'inline-size',
      }}
      className="absolute inset-0 overflow-hidden rounded-[20px] bg-white border border-slate-900/[0.12] flex flex-col justify-between"
    >
      <div className="bg-[#0F172A] px-[4.8%] py-[2.8%] flex items-center justify-between text-white">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#10B981]" aria-hidden="true" />
          <span
            style={{ fontSize: 'clamp(8px, 2.2cqw, 10.5px)' }}
            className="font-mono font-semibold uppercase tracking-[0.1em]"
          >
            Roadside Triage &bull; 0.4s Read
          </span>
        </div>
        <span
          style={{ fontSize: 'clamp(8px, 2.2cqw, 10.5px)' }}
          className="rounded-md bg-[#F43F5E] px-2 py-0.5 font-mono font-bold text-white"
        >
          O&minus;
        </span>
      </div>

      <div className="flex-1 px-[4.8%] py-[3%] flex flex-col justify-between gap-[2cqw]">
        <div className="grid grid-cols-2 gap-[2.2cqw]">
          <div className="rounded-xl bg-[#FFF1F2] border border-[#F43F5E]/25 p-[2.6cqw]">
            <span
              style={{ fontSize: 'clamp(7px, 1.85cqw, 8.5px)' }}
              className="block font-mono font-semibold uppercase tracking-[0.08em] text-[#BE123C]"
            >
              Critical Allergy
            </span>
            <p
              style={{ fontSize: 'clamp(9.5px, 2.6cqw, 12px)' }}
              className="mt-0.5 font-semibold text-[#0F172A] leading-tight"
            >
              Penicillin (Anaphylaxis)
            </p>
          </div>

          <div className="rounded-xl bg-[#F8FAFC] border border-slate-900/[0.08] p-[2.6cqw]">
            <span
              style={{ fontSize: 'clamp(7px, 1.85cqw, 8.5px)' }}
              className="block font-mono font-semibold uppercase tracking-[0.08em] text-[#64748B]"
            >
              Active Medication
            </span>
            <p
              style={{ fontSize: 'clamp(9.5px, 2.6cqw, 12px)' }}
              className="mt-0.5 font-semibold text-[#0F172A] leading-tight"
            >
              EpiPen 0.3 mg PRN
            </p>
          </div>
        </div>

        <div
          className="min-h-[56px] w-full rounded-xl bg-[#F43F5E] px-4 flex items-center justify-center gap-2 text-white shadow-sm"
          aria-label="Simulated one-tap emergency call button"
        >
          <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span
            style={{ fontSize: 'clamp(11px, 3cqw, 14px)' }}
            className="font-mono font-semibold tracking-[0.01em] truncate"
          >
            Call ICE Contact &mdash; +91 98XXX XXXXX
          </span>
        </div>
      </div>
    </div>
  );
}
