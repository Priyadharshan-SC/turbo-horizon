import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { TrackItem } from '../config/eventConfig';
import { TrackVisual } from './TrackVisual';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface TrackCardProps {
  track: TrackItem;
  index: number;
}

export const TrackCard: React.FC<TrackCardProps> = ({ track, index }) => {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <motion.article
      initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.52,
        delay: (index % 3) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative flex flex-col bg-[#141A22] border border-white/10 hover:border-[#F5C518]/65 transition-all duration-300 overflow-hidden shadow-[0_12px_36px_rgba(0,0,0,0.45)] hover:shadow-[0_0_32px_rgba(245,197,24,0.12)]"
    >
      {/* Subtle Top Border Illumination Sweep */}
      <div
        className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#F5C518] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20"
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
          <span className="px-2.5 py-1 bg-[#080A0D]/85 border border-white/15 font-mono-tech text-[10px] tracking-[0.2em] text-[#F5C518]">
            {track.code}
          </span>
          <span className="px-2 py-1 bg-[#080A0D]/80 border border-white/10 font-mono-tech text-[10px] tracking-[0.16em] text-[#A5ADB8]">
            {track.accentSpec}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex-1 flex flex-col justify-between p-6">
        <div>
          <div className="font-mono-tech text-[10px] tracking-[0.2em] text-[#3478A8] uppercase mb-2">
            {track.subtitle}
          </div>

          <h3 className="font-display text-2xl sm:text-[28px] font-bold tracking-[0.04em] uppercase text-[#F5F5F5] group-hover:text-[#F5C518] transition-colors leading-tight">
            {track.title}
          </h3>

          <p className="mt-3 text-sm sm:text-[15px] text-[#A5ADB8] leading-relaxed">
            {track.description}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
          <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#68727E] uppercase">
            {track.telemetryTag}
          </span>
          <span
            className="inline-flex items-center justify-center w-7 h-7 border border-white/15 text-[#A5ADB8] group-hover:border-[#F5C518] group-hover:bg-[#F5C518] group-hover:text-[#080A0D] transition-all duration-300 shrink-0"
            aria-hidden="true"
          >
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </motion.article>
  );
};
