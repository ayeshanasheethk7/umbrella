'use client';

import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { MediQrArcEngraving, MediQrCrossEmblem } from './mediqr-card-artwork';

export interface MediQrFrontFaceProps {
  arcPrefix: string;
  cleanName: string;
  cleanPassId: string;
  cleanBlood: string;
  nameFontSize: string;
  isHovered: boolean;
  sheenRef?: React.RefObject<HTMLDivElement>;
}

/**
 * Midnight-Navy Metallic Front Face (ISO CR80) matching the physical MediQR card design:
 * Deep satin navy metallic finish, cobalt-beveled rim, silver-cobalt QR-cross emblem,
 * right-side concentric arc engraving, crisp cardholder name, hairline divider, Pass ID & Blood Group.
 */
export function MediQrFrontFace({
  arcPrefix,
  cleanName,
  cleanPassId,
  cleanBlood,
  nameFontSize,
  isHovered,
  sheenRef,
}: MediQrFrontFaceProps) {
  return (
    <div
      style={{
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        containerType: 'inline-size',
        background:
          'radial-gradient(128% 115% at 14% 8%, #1B366B 0%, #101E3C 52%, #071128 100%)',
        boxShadow:
          'inset 0 1.5px 0 rgba(219, 234, 254, 0.34), inset 0 -1.5px 0 rgba(37, 99, 235, 0.55)',
      }}
      className="absolute inset-0 overflow-hidden rounded-[18px] sm:rounded-[20px] border-[1.5px] border-[#2563EB]/75 p-[6%] flex flex-col justify-between text-white"
    >
      {/* Subtle diagonal satin metallic sheen */}
      <div
        aria-hidden="true"
        style={{
          background:
            'linear-gradient(118deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.02) 34%, transparent 56%, rgba(37,99,235,0.12) 100%)',
        }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Fine Right-Edge Concentric Arc Engraving */}
      <MediQrArcEngraving idPrefix={arcPrefix} />

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-200 ${
          isHovered ? 'opacity-80' : 'opacity-0'
        }`}
      >
        <MediQrArcEngraving idPrefix={arcPrefix} highlight />
      </div>

      {/* Prismatic Glass Cursor Sheen */}
      <div
        ref={sheenRef}
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(320px circle at var(--sx, 32%) var(--sy, 24%), rgba(227, 241, 252, 0.28) 0%, rgba(119, 173, 232, 0.11) 42%, transparent 72%)',
          mixBlendMode: 'screen',
        }}
        className="pointer-events-none absolute inset-0 rounded-[18px] sm:rounded-[20px]"
      />

      {/* Top Row: MediQR wordmark + raised silver-cobalt QR-cross emblem */}
      <div className="relative z-10 flex items-start justify-between">
        <span
          style={{ fontSize: 'clamp(13px, 4cqw, 18px)' }}
          className="font-display font-bold tracking-[-0.025em] text-white leading-none pt-0.5 drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]"
        >
          MediQR
        </span>
        <MediQrCrossEmblem
          idPrefix={arcPrefix}
          className="h-[11.5cqw] w-[11.5cqw] max-h-[48px] max-w-[48px] min-h-[30px] min-w-[30px] shrink-0 drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]"
        />
      </div>

      {/* Center-Left: Widely tracked caption + crisp cardholder name */}
      <div className="relative z-10 max-w-[68%] space-y-[1.4cqw] my-auto py-1">
        <p
          style={{ fontSize: 'clamp(7.5px, 2.15cqw, 10px)' }}
          className="font-sans font-semibold uppercase tracking-[0.22em] text-glacier leading-tight"
        >
          Emergency Medical Pass
        </p>
        <p
          style={{ fontSize: nameFontSize }}
          className="font-display font-bold tracking-[-0.025em] text-white leading-[1.1] truncate drop-shadow-[0_1px_3px_rgba(0,0,0,0.28)]"
          title={cleanName}
        >
          {cleanName}
        </p>
      </div>

      {/* Bottom Rule + Pass ID (Left) & Blood Group (Right) */}
      <div className="relative z-10 space-y-[2.2cqw]">
        <div className="h-px w-full bg-gradient-to-r from-glacier/50 via-glacier/40 to-glacier/20" />
        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0">
            <span
              style={{ fontSize: 'clamp(7px, 1.85cqw, 8.5px)' }}
              className="block font-mono font-medium uppercase tracking-[0.15em] text-glacier/85 leading-none mb-[1.1cqw]"
            >
              Pass ID
            </span>
            <span
              style={{ fontSize: 'clamp(10.5px, 3.2cqw, 15px)' }}
              className="block font-mono font-medium tracking-[0.04em] text-white leading-none truncate"
            >
              {cleanPassId}
            </span>
          </div>

          <div className="text-right shrink-0">
            <span
              style={{ fontSize: 'clamp(7px, 1.85cqw, 8.5px)' }}
              className="block font-mono font-medium uppercase tracking-[0.15em] text-glacier/85 leading-none mb-[1.1cqw]"
            >
              Blood Group
            </span>
            <span
              style={{ fontSize: 'clamp(13px, 4.1cqw, 19px)' }}
              className="block font-display font-bold text-white leading-none"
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
  sheenRef?: React.RefObject<HTMLDivElement>;
}

/**
 * Brushed Pearl-Silver Metallic Back Face (ISO CR80) matching the physical MediQR card design:
 * Satin pearl-blue metallic body, crisp vertical cobalt accent line on right edge,
 * top-left navy MediQR wordmark, high-contrast white-padded QR + Pass ID on left,
 * Emergency details / Scan to view + horizontal divider + Emergency Contact on right.
 */
export function MediQrBackFace({
  cleanPassId,
  emergencyUrl,
  hasContact,
  emergencyContactName,
  emergencyContactRelation,
  emergencyContactPhone,
  sheenRef,
}: MediQrBackFaceProps) {
  return (
    <div
      style={{
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        transform: 'rotateY(180deg)',
        containerType: 'inline-size',
        background:
          'linear-gradient(138deg, #F9FCFF 0%, #EAF3FC 48%, #D3E3F5 100%)',
        boxShadow:
          'inset 0 1.5px 0 rgba(255, 255, 255, 0.96), inset 0 -1.5px 0 rgba(16, 30, 60, 0.14)',
      }}
      className="absolute inset-0 overflow-hidden rounded-[18px] sm:rounded-[20px] border-[1.5px] border-[#2563EB]/35 p-[5.4%] pr-[6.8%] flex flex-col justify-between text-navy"
    >
      {/* Brushed satin metallic micro-texture */}
      <div
        aria-hidden="true"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(16,30,60,0.016) 0px, rgba(16,30,60,0.016) 1px, transparent 1px, transparent 3px)',
        }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Prismatic Glass Cursor Sheen */}
      <div
        ref={sheenRef}
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(300px circle at var(--sx, 65%) var(--sy, 25%), rgba(255, 255, 255, 0.65) 0%, rgba(188, 217, 245, 0.16) 45%, transparent 72%)',
        }}
        className="pointer-events-none absolute inset-0 rounded-[18px] sm:rounded-[20px]"
      />

      {/* Fine vertical cobalt accent line near right edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[3.4%] top-[6.2%] bottom-[6.2%] w-[1.5px] bg-royal-600/85 rounded-full"
      />

      {/* Upper-Left: Deep Navy MediQR Wordmark */}
      <div className="relative z-10 flex items-center justify-between">
        <span
          style={{ fontSize: 'clamp(12px, 3.6cqw, 16px)' }}
          className="font-display font-bold tracking-[-0.025em] text-navy leading-none"
        >
          MediQR
        </span>
      </div>

      {/* Two-Column Body: Left Scannable QR + Pass ID | Right Emergency Details + Contact */}
      <div className="relative z-10 flex-1 grid grid-cols-12 items-center gap-[4.5cqw] pt-[1.5cqw]">
        <div className="col-span-5 flex flex-col items-center">
          <div className="w-full max-w-[32cqw] aspect-square bg-white rounded-[8px] p-[4.5%] shadow-[0_2px_8px_rgba(16,30,60,0.12)] border border-white flex items-center justify-center">
            <QRCodeSVG
              value={emergencyUrl || 'https://mediqr-id.vercel.app'}
              size={168}
              level="Q"
              fgColor="#0A152E"
              bgColor="#FFFFFF"
              marginSize={4}
              className="h-full w-full"
            />
          </div>
          <span
            style={{ fontSize: 'clamp(8.5px, 2.6cqw, 12px)' }}
            className="mt-[1.8cqw] font-mono font-medium tracking-[0.04em] text-navy leading-none text-center truncate max-w-full"
          >
            {cleanPassId}
          </span>
        </div>

        <div className="col-span-7 flex flex-col justify-center space-y-[2.3cqw] min-w-0">
          <div className="space-y-[0.9cqw]">
            <p
              style={{ fontSize: 'clamp(13px, 4.4cqw, 20px)' }}
              className="font-display font-bold tracking-[-0.025em] text-navy leading-[1.06]"
            >
              Emergency
              <br />
              details
            </p>
            <p
              style={{ fontSize: 'clamp(9.5px, 2.9cqw, 13.5px)' }}
              className="font-sans font-medium text-navy/85 leading-tight"
            >
              Scan to view
            </p>
          </div>

          <div className="h-px w-full bg-navy/50" />

          {hasContact ? (
            <div className="space-y-[0.9cqw] min-w-0">
              <p
                style={{ fontSize: 'clamp(7px, 1.9cqw, 8.5px)' }}
                className="font-mono font-semibold uppercase tracking-[0.14em] text-text-body-secondary leading-none"
              >
                Emergency Contact
              </p>
              <p
                style={{ fontSize: 'clamp(9.5px, 2.9cqw, 13.5px)' }}
                className="font-sans font-semibold text-navy leading-tight truncate"
              >
                {emergencyContactName.trim() || 'Emergency Contact'}
                {emergencyContactRelation.trim()
                  ? ` \u00B7 ${emergencyContactRelation.trim()}`
                  : ''}
              </p>
              {emergencyContactPhone.trim() && (
                <p
                  style={{ fontSize: 'clamp(9px, 2.75cqw, 13px)' }}
                  className="font-mono font-medium text-navy leading-tight truncate"
                >
                  {emergencyContactPhone.trim()}
                </p>
              )}
            </div>
          ) : (
            <p
              style={{ fontSize: 'clamp(8.5px, 2.4cqw, 11px)' }}
              className="font-sans text-text-body-secondary leading-snug"
            >
              Scan QR for verified blood group, critical allergies, and emergency medical overview.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
