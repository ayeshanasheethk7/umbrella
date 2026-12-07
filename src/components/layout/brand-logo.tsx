import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md';
  showSubtitle?: boolean;
}

/**
 * Geometric Clinical Teal MediQR emblem: QR corner brackets + medical cross.
 */
export function BrandLogo({ size = 'md', showSubtitle = true }: BrandLogoProps) {
  const iconBox = size === 'sm' ? 'h-8 w-8 rounded-[10px]' : 'h-9 w-9 rounded-[10px]';
  const svgSize = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5';

  return (
    <div className="flex items-center gap-2.5">
      <div
        className={`flex ${iconBox} items-center justify-center bg-[#0D9488] text-white shadow-[0_2px_10px_rgba(13,148,136,0.28),inset_0_1px_0_rgba(255,255,255,0.28)] shrink-0`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={svgSize}
          aria-hidden="true"
        >
          <path
            d="M4 8V5.5C4 4.67 4.67 4 5.5 4H8M16 4h2.5C19.33 4 20 4.67 20 5.5V8M20 16v2.5c0 .83-.67 1.5-1.5 1.5H16M8 20H5.5C4.67 20 4 19.33 4 18.5V16"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 8.2v7.6M8.2 12h7.6"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="flex flex-col">
        <span className="font-display text-base font-extrabold tracking-[-0.025em] text-[#0F172A] leading-tight">
          MediQR
        </span>
        {showSubtitle && (
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#64748B] leading-none mt-0.5">
            Clinical ID
          </span>
        )}
      </div>
    </div>
  );
}
