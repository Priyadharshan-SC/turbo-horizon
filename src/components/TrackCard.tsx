import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ChevronDown } from 'lucide-react';
import type { TrackItem } from '../config/eventConfig';
import { TrackVisual } from './TrackVisual';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface TrackCardProps {
  track: TrackItem;
  index: number;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export const TrackCard: React.FC<TrackCardProps> = ({
  track,
  index,
  isSelected,
  onSelect,
}) => {
  const reducedMotion = usePrefersReducedMotion();
  const cardRef = useRef<HTMLElement | null>(null);
  const [hoverGlow, setHoverGlow] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setHoverGlow({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <motion.article
      ref={cardRef}
      initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.52,
        delay: (index % 3) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHoverGlow((prev) => ({ ...prev, active: false }))}
      className={`group relative flex flex-col bg-[#141A22] border transition-all duration-300 overflow-hidden amber-edge-glow ${
        isSelected
          ? 'border-[#F5C518] shadow-[0_0_36px_rgba(245,197,24,0.22)] -translate-y-1'
          : 'border-white/10 hover:border-[#F5C518]/70 hover:-translate-y-1 hover:shadow-[0_0_32px_rgba(245,197,24,0.16)]'
      }`}
    >
      {/* Interactive pointer-following card spotlight */}
      {hoverGlow.active && !reducedMotion && (
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 pointer-events-none z-10 transition-opacity duration-300"
          style={{
            background: `radial-gradient(320px circle at ${hoverGlow.x}% ${hoverGlow.y}%, rgba(255, 245, 200, 0.12), rgba(245, 197, 24, 0.06) 40%, transparent 72%)`,
          }}
        />
      )}

      {/* Subtle Top Border Illumination Sweep */}
      <div
        className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#F5C518] to-transparent transition-opacity duration-500 z-20 ${
          isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`}
        aria-hidden="true"
      />

      {/* Top Visual Stage */}
      <div className="relative h-52 sm:h-56 w-full border-b border-white/10 overflow-hidden">
        <TrackVisual
          trackId={track.id}
          imageSrc={track.image}
          imageAlt={track.imageAlt}
        />

        {/* Floating Top HUD Telemetry Badge */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-10 pointer-events-none">
          <span className="px-2.5 py-1 bg-[#080A0D]/90 border border-[#F5C518]/45 font-mono-tech text-[10px] tracking-[0.2em] text-[#F5C518]">
            {track.code}
          </span>
          <span className="px-2 py-1 bg-[#080A0D]/85 border border-white/15 font-mono-tech text-[10px] tracking-[0.16em] text-[#D0D6DF]">
            {track.accentSpec}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="relative z-10 flex-1 flex flex-col justify-between p-6">
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#3478A8] uppercase">
              {track.subtitle}
            </span>
            <span className="font-mono-tech text-[9px] tracking-[0.16em] text-[#68727E] uppercase">
              {track.domain}
            </span>
          </div>

          <h3 className="font-display text-2xl sm:text-[28px] font-bold tracking-[0.04em] uppercase text-[#F5F5F5] group-hover:text-[#F5C518] transition-colors leading-tight">
            {track.title}
          </h3>

          <p className="mt-3 text-sm sm:text-[15px] text-[#B4BCC8] leading-relaxed">
            {track.description}
          </p>

          {/* Expandable Tactical Capabilities Brief */}
          {isSelected && (
            <motion.div
              initial={reducedMotion ? undefined : { opacity: 0, height: 0 }}
              animate={reducedMotion ? undefined : { opacity: 1, height: 'auto' }}
              transition={{ duration: 0.25 }}
              className="mt-4 pt-4 border-t border-[#F5C518]/30 space-y-2.5"
            >
              <div className="font-mono-tech text-[10px] tracking-[0.2em] text-[#F5C518] uppercase">
                TACTICAL CAPABILITIES
              </div>
              <ul className="space-y-1.5">
                {track.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-start gap-2 text-xs sm:text-[13px] text-[#F5F5F5]/90"
                  >
                    <CheckCircle2
                      className="w-3.5 h-3.5 text-[#F5C518] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs font-mono-tech text-[#A5ADB8] pt-1">
                {track.missionScope}
              </p>
            </motion.div>
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
          <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#68727E] uppercase">
            {track.telemetryTag}
          </span>
          <button
            type="button"
            onClick={() => onSelect(track.id)}
            aria-expanded={isSelected}
            aria-label={`${isSelected ? 'Collapse' : 'Inspect'} ${track.title} division specs`}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 border font-mono-tech text-[10px] tracking-[0.14em] uppercase transition-all duration-300 shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518] ${
              isSelected
                ? 'border-[#F5C518] bg-[#F5C518] text-[#080A0D] font-bold'
                : 'border-white/15 text-[#D0D6DF] group-hover:border-[#F5C518] group-hover:text-[#F5C518]'
            }`}
          >
            <span>{isSelected ? 'HIDE SPECS' : 'INSPECT'}</span>
            {isSelected ? (
              <ChevronDown className="w-3.5 h-3.5 rotate-180" aria-hidden="true" />
            ) : (
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </motion.article>
  );
};
