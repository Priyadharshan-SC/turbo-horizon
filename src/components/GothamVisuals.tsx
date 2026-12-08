import React from 'react';
import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface BatSignalProjectionProps {
  className?: string;
  size?: number;
  variant?: 'hero' | 'cta' | 'watermark';
}

/**
 * Circular golden searchlight disc projecting an angular Batman-inspired
 * winged emblem into the storm clouds.
 */
export const BatSignalProjection: React.FC<BatSignalProjectionProps> = ({
  className = '',
  size = 240,
  variant = 'hero',
}) => {
  const reducedMotion = usePrefersReducedMotion();

  const isWatermark = variant === 'watermark';
  const discOpacity = isWatermark ? 0.36 : variant === 'cta' ? 0.94 : 0.92;

  return (
    <motion.div
      initial={reducedMotion ? undefined : { opacity: 0, scale: 0.92 }}
      whileInView={reducedMotion ? undefined : { opacity: discOpacity, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      style={{ width: size, height: size }}
      aria-hidden="true"
      className={`pointer-events-none select-none relative flex items-center justify-center ${className}`}
    >
      {/* Atmospheric outer cloud bloom */}
      {!isWatermark && (
        <div
          className="absolute -inset-12 rounded-full animate-signal-pulse"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 246, 198, 0.42) 0%, rgba(245, 197, 24, 0.28) 38%, rgba(245, 197, 24, 0.08) 66%, transparent 78%)',
            filter: 'blur(16px)',
          }}
        />
      )}

      {/* Searchlight projection disc */}
      <svg
        viewBox="0 0 240 240"
        className={`w-full h-full ${
          variant === 'hero'
            ? '-rotate-6 skew-y-3'
            : variant === 'cta'
            ? 'scale-y-95'
            : ''
        }`}
        fill="none"
      >
        <defs>
          <radialGradient id={`signalDisc-${variant}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF7D6" stopOpacity={isWatermark ? 0.62 : 0.94} />
            <stop offset="55%" stopColor="#F5C518" stopOpacity={isWatermark ? 0.44 : 0.82} />
            <stop offset="86%" stopColor="#D8A900" stopOpacity={isWatermark ? 0.18 : 0.5} />
            <stop offset="100%" stopColor="#F5C518" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Illuminated Cloud Disc */}
        <circle cx="120" cy="120" r="106" fill={`url(#signalDisc-${variant})`} />
        <circle
          cx="120"
          cy="120"
          r="98"
          stroke="#F5C518"
          strokeOpacity={isWatermark ? 0.5 : 0.58}
          strokeWidth="1.4"
          strokeDasharray="6 6"
        />

        {/* Angular Bat-Signal Silhouette */}
        <path
          d="M120 78 L125 94 L132 82 L134 99 C150 96 168 89 186 78 C181 96 177 109 198 113 C181 121 169 128 164 140 C154 130 144 131 136 142 C131 134 125 139 120 162 C115 139 109 134 104 142 C96 131 86 130 76 140 C71 128 59 121 42 113 C63 109 59 96 54 78 C72 89 90 96 106 99 L108 82 L115 94 Z"
          fill="#07090C"
          fillOpacity={isWatermark ? 0.88 : 0.96}
        />
      </svg>
    </motion.div>
  );
};

interface NocturnalBatSilhouettesProps {
  className?: string;
  density?: 'hero' | 'subtle';
}

const BatGlyph: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 64 28" fill="currentColor" className={className} aria-hidden="true">
    <path d="M32 10 L34 6 L36 10 C42 9 49 5 57 1 C54 8 56 13 64 15 C55 17 48 19 44 23 C40 19 36 20 32 26 C28 20 24 19 20 23 C16 19 9 17 0 15 C8 13 10 8 7 1 C15 5 22 9 28 10 L30 6 Z" />
  </svg>
);

/**
 * Nocturnal bat silhouettes drifting across storm mist and rooftops.
 */
export const NocturnalBatSilhouettes: React.FC<NocturnalBatSilhouettesProps> = ({
  className = '',
  density = 'subtle',
}) => {
  const bats =
    density === 'hero'
      ? [
          { top: '14%', right: '21%', width: 46, opacity: 0.85, rotate: '-10deg', delay: '0s' },
          { top: '20%', right: '14%', width: 32, opacity: 0.72, rotate: '8deg', delay: '-4s' },
          { top: '11%', right: '30%', width: 26, opacity: 0.62, rotate: '-14deg', delay: '-7s' },
          { top: '27%', right: '26%', width: 36, opacity: 0.68, rotate: '6deg', delay: '-2s' },
          { top: '18%', left: '54%', width: 24, opacity: 0.56, rotate: '-6deg', delay: '-9s' },
        ]
      : [
          { top: '16%', right: '10%', width: 40, opacity: 0.68, rotate: '-8deg', delay: '-1s' },
          { top: '24%', right: '18%', width: 28, opacity: 0.56, rotate: '10deg', delay: '-5s' },
          { top: '19%', left: '12%', width: 32, opacity: 0.52, rotate: '-12deg', delay: '-8s' },
        ];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-0 overflow-hidden ${className}`}
    >
      {bats.map((bat, idx) => (
        <div
          key={idx}
          style={{
            top: bat.top,
            right: bat.right,
            left: bat.left,
            width: `${bat.width}px`,
            opacity: bat.opacity,
            transform: `rotate(${bat.rotate})`,
            animationDelay: bat.delay,
          }}
          className="absolute text-[#05070A] drop-shadow-[0_0_10px_rgba(245,197,24,0.34)] animate-bat-glide"
        >
          <BatGlyph className="w-full h-auto" />
        </div>
      ))}
    </div>
  );
};

interface BatmanSentinelProps {
  className?: string;
  flip?: boolean;
}

/**
 * Neo-noir silhouette of a caped Batman-inspired Dark Knight sentinel
 * perched on a gothic rooftop ledge overlooking Gotham City.
 */
export const BatmanSentinel: React.FC<BatmanSentinelProps> = ({
  className = '',
  flip = false,
}) => {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <motion.div
      initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <svg
        viewBox="0 0 340 420"
        className={`w-full h-full ${flip ? '-scale-x-100' : ''}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="sentinelRimHalo" cx="56%" cy="32%" r="52%">
            <stop offset="0%" stopColor="#F5C518" stopOpacity="0.34" />
            <stop offset="55%" stopColor="#F5C518" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#080A0D" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="capeShade" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0C1016" />
            <stop offset="100%" stopColor="#050608" />
          </linearGradient>
        </defs>

        {/* Golden Searchlight Atmospheric Halo Behind Sentinel */}
        <circle cx="185" cy="145" r="145" fill="url(#sentinelRimHalo)" />

        {/* Gothic Rooftop Stone Ledge & Gargoyle Base */}
        <path
          d="M0 420 V338 H66 L80 318 H138 L152 336 H238 L254 316 H302 L322 338 H340 V420 Z"
          fill="#07090C"
        />
        <path
          d="M66 338 L80 318 H138 L152 336 H238 L254 316 H302 L322 338"
          stroke="rgba(245, 197, 24, 0.45)"
          strokeWidth="1.5"
        />

        {/* Sweeping Windswept Dark Cape & Serrated Edge */}
        <path
          d="M172 104 C132 114, 92 146, 56 196 C38 221, 18 242, 6 266 L38 258 L46 286 L78 272 L90 306 L124 290 L144 334 H228 L234 260 L226 164 L216 116 Z"
          fill="url(#capeShade)"
          stroke="rgba(245, 197, 24, 0.35)"
          strokeWidth="1.2"
        />

        {/* Chiseled Batman Sentinel Silhouette: Pointed Cowl, Broad Shoulders, Torso & Stance */}
        <path
          d="M180 48 L184 72 L195 75 L200 44 L203 78 L208 92 L205 104 L218 112 L226 138 L222 198 L228 265 L234 336 H204 L198 255 L186 244 L172 336 H144 L154 246 L150 184 L156 122 L171 105 L170 86 Z"
          fill="#05070A"
        />

        {/* Crisp Golden Rim Highlight Catching Searchlight Along Cowl & Shoulder */}
        <path
          d="M200 44 L203 78 L208 92 L205 104 L218 112 L226 138 L224 188"
          stroke="#F5C518"
          strokeOpacity="0.82"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M180 48 L175 74 L170 86"
          stroke="#F5C518"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Sharp Narrow Illuminated Cowl Eye Slit */}
        <polygon points="193,86 203,84 199,89" fill="#F5C518" fillOpacity="0.92" />
      </svg>
    </motion.div>
  );
};

/**
 * Obsidian gothic rooftop parapet & skyline spire foreground edge silhouette.
 */
export const GothamRooftopParapet: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none select-none absolute inset-x-0 bottom-0 overflow-hidden ${className}`}
  >
    <svg
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className="w-full h-14 sm:h-20 lg:h-24 text-[#080A0D]"
      fill="currentColor"
    >
      <path d="M0 120 V42 H58 V24 H76 V42 H142 V58 H230 V78 H345 V64 H385 V88 H520 V95 H640 V82 H690 V96 H825 V84 H915 V62 H948 V36 H962 V62 H1025 V78 H1145 V52 H1188 V28 H1206 V52 H1270 V68 H1355 V38 H1392 V20 H1410 V38 H1440 V120 Z" />
      <path
        d="M58 24 H76 M948 36 H962 M1188 28 H1206 M1392 20 H1410"
        stroke="rgba(245,197,24,0.55)"
        strokeWidth="1.5"
        fill="none"
      />
    </svg>
  </div>
);
