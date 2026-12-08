import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Crosshair } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import {
  computeCountdown,
  getEventAnchorMs,
  pad2,
} from '../utils/countdown';

export const MissionCountdown: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();
  const sprintTotalSeconds = eventConfig.durationHours * 3600;

  const configuredStartMs = eventConfig.eventStartIso
    ? Date.parse(eventConfig.eventStartIso)
    : Number.NaN;
  const hasConfiguredStart = Number.isFinite(configuredStartMs);
  const targetDateMs = getEventAnchorMs(
    eventConfig.eventYear,
    eventConfig.eventStartIso
  );

  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  let headerLabel = 'GOTHAM CHRONOGRAPH // T-MINUS';
  let statusBadge = `JAN 07 • ${eventConfig.eventYear}`;
  let footerLeft = `06-HOUR SPRINT // ${eventConfig.eventDateLabel.toUpperCase()}`;
  let footerRight = `${eventConfig.hostShort} • PRE-BUILT PROJECT REQUIRED`;
  let breakdown = computeCountdown(targetDateMs, nowMs);
  let activeSprintPct = 0;

  if (hasConfiguredStart) {
    const sprintEndMs = configuredStartMs + sprintTotalSeconds * 1000;
    if (nowMs < configuredStartMs) {
      headerLabel = 'GOTHAM LAUNCH // T-MINUS';
      breakdown = computeCountdown(configuredStartMs, nowMs);
    } else if (nowMs <= sprintEndMs) {
      const remainingSec = Math.max(0, (sprintEndMs - nowMs) / 1000);
      headerLabel = 'MISSION ACTIVE // 06H SPRINT';
      statusBadge = 'LIVE OPERATION';
      footerRight = 'EXECUTION CLOCK RUNNING';
      breakdown = computeCountdown(sprintEndMs, nowMs);
      activeSprintPct =
        ((sprintTotalSeconds - remainingSec) / sprintTotalSeconds) * 100;
    } else {
      headerLabel = 'OPERATION CONCLUDED';
      statusBadge = 'COMPLETE';
      footerRight = '06-HOUR WINDOW COMPLETED';
      breakdown = {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        isComplete: true,
      };
      activeSprintPct = 100;
    }
  } else if (breakdown.isComplete) {
    headerLabel = 'MISSION DAY // JANUARY 07';
    statusBadge = 'DEPLOYMENT DAY';
  }

  const segments = [
    { value: pad2(breakdown.days), unit: 'DAYS', highlight: false },
    { value: pad2(breakdown.hours), unit: 'HRS', highlight: false },
    { value: pad2(breakdown.minutes), unit: 'MIN', highlight: false },
    { value: pad2(breakdown.seconds), unit: 'SEC', highlight: true },
  ];

  return (
    <div
      className="tactical-corners amber-edge-glow relative bg-[#0B0E13]/90 backdrop-blur-md border border-[#F5C518]/35 p-4 sm:p-5 overflow-hidden"
      aria-label={`Countdown to ${eventConfig.eventDateLabel}, ${eventConfig.eventYear}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-16 bg-[radial-gradient(ellipse_at_top,rgba(245,197,24,0.12),transparent_70%)] pointer-events-none"
      />

      {/* Batcomputer Chronograph Header */}
      <div className="relative z-10 flex items-center justify-between gap-2 pb-3 mb-3.5 border-b border-white/10">
        <div className="flex items-center gap-2 min-w-0">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            className="text-[#F5C518] shrink-0"
            aria-hidden="true"
          >
            <path
              d="M2 8L7 12L12 5L17 12L22 8L18 17L12 14L6 17L2 8Z"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinejoin="miter"
            />
          </svg>
          <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.18em] text-[#F5C518] uppercase truncate">
            {headerLabel}
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-[#141A22] border border-[#F5C518]/35 font-mono-tech text-[9px] sm:text-[10px] tracking-[0.16em] text-[#F5F5F5] shrink-0">
          <Crosshair className="w-2.5 h-2.5 text-[#F5C518]" aria-hidden="true" />
          <span>{statusBadge}</span>
        </span>
      </div>

      {/* 4-Unit Digital Countdown Matrix */}
      <div
        className="relative z-10 grid grid-cols-4 gap-2 sm:gap-2.5 text-center"
        aria-live="off"
      >
        {segments.map((seg) => (
          <div
            key={seg.unit}
            className={`relative bg-[#07090C]/90 border py-2.5 px-1 transition-colors ${
              seg.highlight
                ? 'border-[#F5C518]/50 shadow-[inset_0_0_16px_rgba(245,197,24,0.08)]'
                : 'border-white/12'
            }`}
          >
            <span
              aria-hidden="true"
              className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-[#F5C518]/65"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-[#F5C518]/65"
            />

            <span
              className={`block font-display text-2xl sm:text-[28px] font-bold tracking-[0.06em] leading-none tabular-nums ${
                seg.highlight
                  ? 'text-[#F5C518] drop-shadow-[0_0_10px_rgba(245,197,24,0.45)]'
                  : 'text-[#F5F5F5]'
              }`}
            >
              {seg.value}
            </span>
            <span className="block font-mono-tech text-[9px] tracking-[0.22em] text-[#68727E] mt-1.5">
              {seg.unit}
            </span>
          </div>
        ))}
      </div>

      {/* Animated Signal Sweep Bar & Footer Metadata */}
      <div className="relative z-10 mt-3.5">
        <div className="relative h-[2px] w-full bg-white/10 overflow-hidden">
          {hasConfiguredStart && activeSprintPct > 0 ? (
            <div
              className="h-full bg-[#F5C518] transition-all duration-500"
              style={{
                width: `${Math.min(100, Math.max(0, activeSprintPct))}%`,
              }}
            />
          ) : !reducedMotion ? (
            <motion.div
              animate={{ x: ['-40%', '140%'] }}
              transition={{
                duration: 2.8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="w-1/3 h-full bg-gradient-to-r from-transparent via-[#F5C518] to-transparent"
            />
          ) : (
            <div className="w-full h-full bg-[#F5C518]/50" />
          )}
        </div>

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[9px] sm:text-[10px] tracking-[0.14em] uppercase">
          <span className="text-[#A5ADB8]">{footerLeft}</span>
          <span className="text-[#F5C518]/90">{footerRight}</span>
        </div>
      </div>
    </div>
  );
};
