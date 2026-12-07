import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md';
  showSubtitle?: boolean;
}

/**
 * MediQR emblem matching mediqr.html:
 * 32px rounded Navy-to-Royal gradient mark with crisp white medical cross + Plus Jakarta Sans extrabold wordmark.
 */
export function BrandLogo({ size = 'md', showSubtitle = false }: BrandLogoProps) {
  const iconBox = size === 'sm' ? 'h-8 w-8 rounded-[9px]' : 'h-8 w-8 rounded-[9px]';
  const svgSize = size === 'sm' ? 'h-4 w-4' : 'h-4 w-4';

  return (
    <div className="inline-flex items-center gap-2.5">
      <div
        style={{ background: 'linear-gradient(135deg, #101E3C, #1D4ED8)' }}
        className={`flex ${iconBox} items-center justify-center text-white shadow-[0_4px_12px_rgba(29,78,216,0.28)] shrink-0`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          className={svgSize}
          aria-hidden="true"
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
      </div>
      <div className="flex flex-col">
        <span className="font-display text-[1.15rem] font-extrabold tracking-[-0.03em] text-navy leading-none">
          MediQR
        </span>
        {showSubtitle && (
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-text-secondary leading-none mt-1">
            Emergency Medical ID
          </span>
        )}
      </div>
    </div>
  );
}
