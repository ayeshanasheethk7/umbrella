'use client';

import React from 'react';
import { motion, type MotionValue } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import { MediQrArcEngraving, MediQrCrossEmblem } from './mediqr-card-artwork';

export interface MediQrFrontFaceProps {
  arcPrefix: string;
  cleanName: string;
  cleanPassId: string;
  cleanBlood: string;
  nameFontSize: string;
  prefersReducedMotion: boolean;
  flipped: boolean;
  isHovered: boolean;
  highlightBg: MotionValue<string>;
}

export function MediQrFrontFace({
  arcPrefix,
  cleanName,
  cleanPassId,
  cleanBlood,
  nameFontSize,
  prefersReducedMotion,
  flipped,
  isHovered,
  highlightBg,
}: MediQrFrontFaceProps) {
  return (
    <div
      style={{
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        containerType: 'inline-size',
        background:
          'linear-gradient(135deg, #162B54 0%, #101F3F 48%, #0A152C 100%)',
      }}
      className="absolute inset-0 overflow-hidden rounded-[14px] sm:rounded-[16px] border-[1.5px] border-[#0855BA] p-[5.8%] flex flex-col justify-between text-white"
    >
      <MediQrArcEngraving idPrefix={arcPrefix} />

      {!prefersReducedMotion && !flipped && (
        <motion.div
          aria-hidden="true"
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.15, ease: 'easeOut' }}
          style={{ backgroundImage: highlightBg }}
          className="pointer-events-none absolute inset-0"
        />
      )}
      {!prefersReducedMotion && !flipped && isHovered && (
        <div className="pointer-events-none absolute inset-0 opacity-75 transition-opacity duration-150">
          <MediQrArcEngraving idPrefix={arcPrefix} highlight />
        </div>
      )}

      {/* Top Row: MediQR wordmark + silver-cobalt QR-cross emblem */}
      <div className="relative z-10 flex items-start justify-between">
        <span
          style={{ fontSize: 'clamp(12px, 3.6cqw, 16px)' }}
          className="font-sans font-semibold tracking-[-0.02em] text-white leading-none pt-0.5"
        >
          MediQR
        </span>
        <MediQrCrossEmblem className="h-[10.5cqw] w-[10.5cqw] max-h-[44px] max-w-[44px] min-h-[28px] min-w-[28px] shrink-0" />
      </div>

      {/* Centre Left: Widely spaced caption + cardholder name */}
      <div className="relative z-10 max-w-[66%] space-y-[1.2cqw] my-auto py-1">
        <p
          style={{ fontSize: 'clamp(7.5px, 2.05cqw, 9.5px)' }}
          className="font-sans font-semibold uppercase tracking-[0.2em] text-[#A6CBEB] leading-tight"
        >
          Emergency Medical Pass
        </p>
        <p
          style={{ fontSize: nameFontSize }}
          className="font-sans font-semibold tracking-[-0.02em] text-white leading-[1.12] truncate"
          title={cleanName}
        >
          {cleanName}
        </p>
      </div>

      {/* Bottom Divider + Pass ID (left) & Blood Group (right) */}
      <div className="relative z-10 space-y-[2.1cqw]">
        <div className="h-px w-full bg-[#A6CBEB]/35" />
        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0">
            <span
              style={{ fontSize: 'clamp(7px, 1.85cqw, 8.5px)' }}
              className="block font-sans font-medium uppercase tracking-[0.14em] text-[#A6CBEB]/85 leading-none mb-[1cqw]"
            >
              Pass ID
            </span>
            <span
              style={{ fontSize: 'clamp(10px, 3.1cqw, 14px)' }}
              className="block font-mono font-medium tracking-[0.04em] text-white leading-none truncate"
            >
              {cleanPassId}
            </span>
          </div>

          <div className="text-right shrink-0">
            <span
              style={{ fontSize: 'clamp(7px, 1.85cqw, 8.5px)' }}
              className="block font-sans font-medium uppercase tracking-[0.14em] text-[#A6CBEB]/85 leading-none mb-[1cqw]"
            >
              Blood Group
            </span>
            <span
              style={{ fontSize: 'clamp(12px, 3.7cqw, 17px)' }}
              className="block font-mono font-semibold text-white leading-none"
            >
              {cleanBlood}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export interface MediQrBackFaceProps {
  cleanPassId: string;
  emergencyUrl: string;
  hasContact: boolean;
  emergencyContactName: string;
  emergencyContactRelation: string;
  emergencyContactPhone: string;
}

export function MediQrBackFace({
  cleanPassId,
  emergencyUrl,
  hasContact,
  emergencyContactName,
  emergencyContactRelation,
  emergencyContactPhone,
}: MediQrBackFaceProps) {
  return (
    <div
      style={{
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        transform: 'rotateY(180deg)',
        containerType: 'inline-size',
        background:
          'linear-gradient(135deg, #F5FAFF 0%, #E6F0FA 52%, #D4E4F4 100%)',
      }}
      className="absolute inset-0 overflow-hidden rounded-[14px] sm:rounded-[16px] border-[1.5px] border-[#0855BA]/40 p-[5.4%] pr-[6.8%] flex flex-col justify-between text-[#101F3F]"
    >
      <div
        aria-hidden="true"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(16,31,63,0.015) 0px, rgba(16,31,63,0.015) 1px, transparent 1px, transparent 3px)',
        }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Fine vertical cobalt accent near right edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[3.4%] top-[6.5%] bottom-[6.5%] w-[1.5px] bg-[#0855BA]/80 rounded-full"
      />

      {/* Upper Left: Navy MediQR wordmark */}
      <div className="relative z-10 flex items-center justify-between">
        <span
          style={{ fontSize: 'clamp(11px, 3.3cqw, 15px)' }}
          className="font-sans font-semibold tracking-[-0.02em] text-[#101F3F] leading-none"
        >
          MediQR
        </span>
      </div>

      {/* Two-column body: Left functional QR + ID, Right details + optional contact */}
      <div className="relative z-10 flex-1 grid grid-cols-12 items-center gap-[4.5cqw] pt-[1.5cqw]">
        <div className="col-span-5 flex flex-col items-center">
          <div className="w-full max-w-[30cqw] aspect-square bg-white rounded-[6px] p-[4%] shadow-[0_1px_4px_rgba(16,31,63,0.1)] flex items-center justify-center">
            <QRCodeSVG
              value={emergencyUrl || 'https://mediqr-id.vercel.app'}
              size={160}
              level="Q"
              fgColor="#000000"
              bgColor="#FFFFFF"
              marginSize={4}
              className="h-full w-full"
            />
          </div>
          <span
            style={{ fontSize: 'clamp(8.5px, 2.55cqw, 11.5px)' }}
            className="mt-[1.6cqw] font-mono font-medium tracking-[0.04em] text-[#101F3F] leading-none text-center truncate max-w-full"
          >
            {cleanPassId}
          </span>
        </div>

        <div className="col-span-7 flex flex-col justify-center space-y-[2.2cqw] min-w-0">
          <div className="space-y-[0.7cqw]">
            <p
              style={{ fontSize: 'clamp(12px, 4cqw, 18px)' }}
              className="font-sans font-semibold tracking-[-0.02em] text-[#101F3F] leading-[1.08]"
            >
              Emergency details
            </p>
            <p
              style={{ fontSize: 'clamp(9.5px, 2.8cqw, 13px)' }}
              className="font-sans font-medium text-[#101F3F]/85 leading-tight"
            >
              Scan to view
            </p>
          </div>

          <div className="h-px w-full bg-[#101F3F]/45" />

          {hasContact ? (
            <div className="space-y-[0.8cqw] min-w-0">
              <p
                style={{ fontSize: 'clamp(7px, 1.9cqw, 8.5px)' }}
                className="font-sans font-semibold uppercase tracking-[0.14em] text-[#435772] leading-none"
              >
                Emergency Contact
              </p>
              <p
                style={{ fontSize: 'clamp(9.5px, 2.8cqw, 13px)' }}
                className="font-sans font-semibold text-[#101F3F] leading-tight truncate"
              >
                {emergencyContactName.trim() || 'Emergency Contact'}
                {emergencyContactRelation.trim()
                  ? ` \u00B7 ${emergencyContactRelation.trim()}`
                  : ''}
              </p>
              {emergencyContactPhone.trim() && (
                <p
                  style={{ fontSize: 'clamp(9px, 2.65cqw, 12.5px)' }}
                  className="font-mono font-medium text-[#101F3F] leading-tight truncate"
                >
                  {emergencyContactPhone.trim()}
                </p>
              )}
            </div>
          ) : (
            <p
              style={{ fontSize: 'clamp(8.5px, 2.4cqw, 11px)' }}
              className="font-sans text-[#435772] leading-snug"
            >
              Scan QR for verified blood group, allergies, and medical overview.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
