import React from 'react';

interface BrandInsigniaProps {
  className?: string;
  size?: number;
}

/**
 * Original Turbo Horizon geometric tactical crest inspired by
 * architectural horizons and twin searchlight beacons.
 */
export const BrandInsignia: React.FC<BrandInsigniaProps> = ({
  className = '',
  size = 36,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer Shield / Tactical Hex Frame */}
      <path
        d="M10 18L32 7L54 18V33L32 57L10 33V18Z"
        fill="#0E1319"
        stroke="#F5C518"
        strokeWidth="2.2"
        strokeLinejoin="miter"
      />
      {/* Inner Architectural Frame */}
      <path
        d="M15 21L32 12.5L49 21V31L32 50L15 31V21Z"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1"
      />
      {/* Twin Searchlight / Horizon Beams */}
      <path
        d="M18 27L32 17L46 27"
        stroke="#F5F5F5"
        strokeWidth="2.4"
        strokeLinecap="square"
      />
      {/* Central Signal Axis */}
      <path
        d="M32 17V45"
        stroke="#F5C518"
        strokeWidth="2.4"
        strokeLinecap="square"
      />
      {/* Lower Velocity Chevron */}
      <path
        d="M21 34L32 46L43 34"
        stroke="#F5C518"
        strokeWidth="2.2"
        strokeLinecap="square"
      />
      {/* Apex Signal Node */}
      <rect x="30" y="15" width="4" height="4" fill="#F5C518" />
    </svg>
  );
};
