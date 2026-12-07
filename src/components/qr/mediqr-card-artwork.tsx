import React from 'react';

const ENGRAVED_ARC_RADII = [160, 204, 248, 292, 336, 380, 424, 468];

/**
 * Subtle nested concentric arc engraving confined strictly to the right-hand
 * portion of the front CR80 card so the cardholder name sits on clean navy.
 */
export function MediQrArcEngraving({
  idPrefix = 'mqr-arc',
  highlight = false,
}: {
  idPrefix?: string;
  highlight?: boolean;
}) {
  const clipId = `${idPrefix}-clip-${highlight ? 'hi' : 'base'}`;
  const gradId = `${idPrefix}-grad-${highlight ? 'hi' : 'base'}`;

  return (
    <svg
      viewBox="0 0 856 540"
      className="pointer-events-none absolute inset-0 h-full w-full"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="488" y="0" width="368" height="418" />
        </clipPath>
        <linearGradient id={gradId} x1="490" y1="80" x2="856" y2="418" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A6CBEB" stopOpacity={highlight ? 0.35 : 0.08} />
          <stop offset="55%" stopColor="#A6CBEB" stopOpacity={highlight ? 0.55 : 0.18} />
          <stop offset="100%" stopColor="#0855BA" stopOpacity={highlight ? 0.42 : 0.12} />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        {ENGRAVED_ARC_RADII.map((radius) => (
          <circle
            key={radius}
            cx="935"
            cy="490"
            r={radius}
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth={highlight ? 1.5 : 1.25}
          />
        ))}
      </g>
    </svg>
  );
}

/**
 * Silver-and-cobalt metallic QR-cross emblem for the front top-right corner.
 */
export function MediQrCrossEmblem({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="mqr-emblem-silver" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5FAFF" />
          <stop offset="48%" stopColor="#B8D4EE" />
          <stop offset="100%" stopColor="#6B98C9" />
        </linearGradient>
        <linearGradient id="mqr-emblem-cobalt" x1="8" y1="4" x2="40" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="55%" stopColor="#0855BA" />
          <stop offset="100%" stopColor="#0A2E6E" />
        </linearGradient>
      </defs>

      {/* Outer bevelled cross */}
      <path
        d="M17.5 4.5H30.5C31.6 4.5 32.5 5.4 32.5 6.5V15.5H41.5C42.6 15.5 43.5 16.4 43.5 17.5V30.5C43.5 31.6 42.6 32.5 41.5 32.5H32.5V41.5C32.5 42.6 31.6 43.5 30.5 43.5H17.5C16.4 43.5 15.5 42.6 15.5 41.5V32.5H6.5C5.4 32.5 4.5 31.6 4.5 30.5V17.5C4.5 16.4 5.4 15.5 6.5 15.5H15.5V6.5C15.5 5.4 16.4 4.5 17.5 4.5Z"
        fill="url(#mqr-emblem-silver)"
        stroke="url(#mqr-emblem-cobalt)"
        strokeWidth="1.4"
      />

      {/* Inner cobalt inlaid frame */}
      <path
        d="M18.5 7.5H29.5V18.5H40.5V29.5H29.5V40.5H18.5V29.5H7.5V18.5H18.5V7.5Z"
        fill="#101F3F"
        fillOpacity="0.88"
        stroke="#0855BA"
        strokeWidth="0.9"
      />

      {/* Micro QR finder squares & matrix dots etched inside the cross */}
      <rect x="20.5" y="9.5" width="7" height="7" rx="1" stroke="#E5F3FC" strokeWidth="1.2" />
      <rect x="22.8" y="11.8" width="2.4" height="2.4" fill="#A6CBEB" />

      <rect x="9.5" y="20.5" width="7" height="7" rx="1" stroke="#E5F3FC" strokeWidth="1.2" />
      <rect x="11.8" y="22.8" width="2.4" height="2.4" fill="#A6CBEB" />

      <rect x="31.5" y="20.5" width="7" height="7" rx="1" stroke="#E5F3FC" strokeWidth="1.2" />
      <rect x="33.8" y="22.8" width="2.4" height="2.4" fill="#0855BA" />

      <rect x="20.5" y="20.5" width="2.5" height="2.5" fill="#E5F3FC" />
      <rect x="25" y="20.5" width="2.5" height="2.5" fill="#A6CBEB" />
      <rect x="20.5" y="25" width="2.5" height="2.5" fill="#A6CBEB" />
      <rect x="25" y="25" width="2.5" height="2.5" fill="#E5F3FC" />

      <rect x="20.5" y="32" width="2.5" height="2.5" fill="#E5F3FC" />
      <rect x="25" y="32" width="2.5" height="2.5" fill="#A6CBEB" />
      <rect x="22.8" y="35.8" width="2.4" height="2.4" fill="#E5F3FC" />
    </svg>
  );
}
