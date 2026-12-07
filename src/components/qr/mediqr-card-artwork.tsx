import React from 'react';

const ENGRAVED_ARC_RADII = [148, 186, 224, 262, 300, 338, 376, 414, 452];

/**
 * Fine nested concentric arc engraving confined strictly to the right-hand
 * region of the metallic midnight-navy front face, matching the physical MediQR card.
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
          <rect x="470" y="0" width="386" height="422" />
        </clipPath>
        <linearGradient id={gradId} x1="480" y1="60" x2="856" y2="420" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#BCD9F5" stopOpacity={highlight ? 0.36 : 0.08} />
          <stop offset="52%" stopColor="#93C5FD" stopOpacity={highlight ? 0.58 : 0.22} />
          <stop offset="100%" stopColor="#2563EB" stopOpacity={highlight ? 0.44 : 0.14} />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        {ENGRAVED_ARC_RADII.map((radius) => (
          <circle
            key={radius}
            cx="918"
            cy="472"
            r={radius}
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth={highlight ? 1.6 : 1.25}
          />
        ))}
      </g>
    </svg>
  );
}

/**
 * Raised metallic silver-and-cobalt 3D beveled QR-cross emblem for the top-right corner
 * of the midnight-navy CR80 front card.
 */
export function MediQrCrossEmblem({
  idPrefix = 'mqr-emb',
  className = '',
}: {
  idPrefix?: string;
  className?: string;
}) {
  const silverId = `${idPrefix}-silver`;
  const cobaltId = `${idPrefix}-cobalt`;
  const sheenId = `${idPrefix}-sheen`;

  return (
    <svg
      viewBox="0 0 52 52"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={silverId} x1="6" y1="4" x2="46" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="35%" stopColor="#D7E8FA" />
          <stop offset="70%" stopColor="#7EAEE5" />
          <stop offset="100%" stopColor="#3B72C4" />
        </linearGradient>
        <linearGradient id={cobaltId} x1="8" y1="6" x2="44" y2="46" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="50%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#0A1D4D" />
        </linearGradient>
        <linearGradient id={sheenId} x1="12" y1="6" x2="36" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Outer metallic beveled medical cross */}
      <path
        d="M19 4.5H33C34.4 4.5 35.5 5.6 35.5 7V16.5H45C46.4 16.5 47.5 17.6 47.5 19V33C47.5 34.4 46.4 35.5 45 35.5H35.5V45C35.5 46.4 34.4 47.5 33 47.5H19C17.6 47.5 16.5 46.4 16.5 45V35.5H7C5.6 35.5 4.5 34.4 4.5 33V19C4.5 17.6 5.6 16.5 7 16.5H16.5V7C16.5 5.6 17.6 4.5 19 4.5Z"
        fill={`url(#${silverId})`}
        stroke={`url(#${cobaltId})`}
        strokeWidth="1.5"
      />

      {/* Deep inlaid midnight-cobalt cross core */}
      <path
        d="M20 8H32V20H44V32H32V44H20V32H8V20H20V8Z"
        fill="#0D1D42"
        fillOpacity="0.92"
        stroke="#3B82F6"
        strokeWidth="0.9"
      />

      {/* Specular top-left bevel catchlight */}
      <path
        d="M19.5 6H32.5V16.5H45V20H32V8H20V20H8V16.5H16.5V6H19.5Z"
        fill={`url(#${sheenId})`}
      />

      {/* Etched silver-ice micro QR finder squares and matrix */}
      <rect x="22.2" y="10.2" width="7.6" height="7.6" rx="1.1" stroke="#E3F1FC" strokeWidth="1.35" />
      <rect x="24.7" y="12.7" width="2.6" height="2.6" fill="#BCD9F5" />

      <rect x="10.2" y="22.2" width="7.6" height="7.6" rx="1.1" stroke="#E3F1FC" strokeWidth="1.35" />
      <rect x="12.7" y="24.7" width="2.6" height="2.6" fill="#BCD9F5" />

      <rect x="34.2" y="22.2" width="7.6" height="7.6" rx="1.1" stroke="#E3F1FC" strokeWidth="1.35" />
      <rect x="36.7" y="24.7" width="2.6" height="2.6" fill="#60A5FA" />

      {/* Center QR data modules */}
      <rect x="22.2" y="22.2" width="2.8" height="2.8" fill="#F8FBFF" />
      <rect x="27" y="22.2" width="2.8" height="2.8" fill="#93C5FD" />
      <rect x="22.2" y="27" width="2.8" height="2.8" fill="#93C5FD" />
      <rect x="27" y="27" width="2.8" height="2.8" fill="#F8FBFF" />

      {/* Bottom arm QR data modules */}
      <rect x="22.2" y="34.5" width="2.8" height="2.8" fill="#E3F1FC" />
      <rect x="27" y="34.5" width="2.8" height="2.8" fill="#77ADE8" />
      <rect x="24.6" y="38.6" width="2.8" height="2.8" fill="#E3F1FC" />
    </svg>
  );
}
