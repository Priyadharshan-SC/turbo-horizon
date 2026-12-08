import React, { useEffect, useState } from 'react';
import { Play, RotateCcw, Timer } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';

interface TimeBreakdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function splitSeconds(totalSeconds: number): TimeBreakdown {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const days = Math.floor(clamped / 86400);
  const hours = Math.floor((clamped % 86400) / 3600);
  const minutes = Math.floor((clamped % 3600) / 60);
  const seconds = clamped % 60;
  return { days, hours, minutes, seconds };
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export const MissionCountdown: React.FC = () => {
  const sprintTotalSeconds = eventConfig.durationHours * 3600;
  const configuredStartMs = eventConfig.eventStartIso
    ? Date.parse(eventConfig.eventStartIso)
    : Number.NaN;
  const hasConfiguredStart = Number.isFinite(configuredStartMs);

  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [simulating, setSimulating] = useState<boolean>(false);
  const [simRemaining, setSimRemaining] = useState<number>(sprintTotalSeconds);

  useEffect(() => {
    if (!hasConfiguredStart && !simulating) return;

    const interval = window.setInterval(() => {
      if (hasConfiguredStart) {
        setNowMs(Date.now());
      } else if (simulating) {
        setSimRemaining((prev) => (prev > 0 ? prev - 1 : 0));
      }
    }, 1000);

    return () => window.clearInterval(interval);
  }, [hasConfiguredStart, simulating]);

  let modeLabel = 'SPRINT WINDOW // STANDBY';
  let subNote = 'START TIME: TO BE ANNOUNCED BY ORGANIZERS';
  let breakdown: TimeBreakdown = splitSeconds(sprintTotalSeconds);
  let progressPct = 0;

  if (hasConfiguredStart) {
    const sprintEndMs = configuredStartMs + sprintTotalSeconds * 1000;
    if (nowMs < configuredStartMs) {
      modeLabel = 'T-MINUS TO LAUNCH';
      subNote = 'COUNTING DOWN TO MISSION START';
      breakdown = splitSeconds((configuredStartMs - nowMs) / 1000);
      progressPct = 0;
    } else if (nowMs <= sprintEndMs) {
      const remainingSec = (sprintEndMs - nowMs) / 1000;
      modeLabel = '06H MISSION ACTIVE';
      subNote = 'HACKATHON SPRINT CLOCK RUNNING';
      breakdown = splitSeconds(remainingSec);
      progressPct = ((sprintTotalSeconds - remainingSec) / sprintTotalSeconds) * 100;
    } else {
      modeLabel = 'SPRINT WINDOW CONCLUDED';
      subNote = '06-HOUR MISSION COMPLETED';
      breakdown = { days: 0, hours: 0, minutes: 0, seconds: 0 };
      progressPct = 100;
    }
  } else if (simulating) {
    modeLabel = 'LIVE 6H SPRINT SIMULATION';
    subNote = 'PREVIEW MODE (START TIME PENDING ORGANIZERS)';
    breakdown = splitSeconds(simRemaining);
    progressPct = ((sprintTotalSeconds - simRemaining) / sprintTotalSeconds) * 100;
  }

  const displayHours =
    breakdown.days > 0 ? breakdown.days * 24 + breakdown.hours : breakdown.hours;

  return (
    <div className="bg-[#080A0D]/80 border border-[#F5C518]/35 p-4 backdrop-blur-md">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <Timer className="w-3.5 h-3.5 text-[#F5C518]" aria-hidden="true" />
          <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#F5C518] uppercase">
            {modeLabel}
          </span>
        </div>

        {!hasConfiguredStart && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSimulating((s) => !s)}
              className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#141A22] hover:bg-[#F5C518] text-[#F5C518] hover:text-[#080A0D] border border-[#F5C518]/40 font-mono-tech text-[9px] tracking-[0.16em] uppercase transition-colors cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#F5C518]"
            >
              <Play className="w-2.5 h-2.5" aria-hidden="true" />
              <span>{simulating ? 'PAUSE' : 'TEST CLOCK'}</span>
            </button>
            {simRemaining < sprintTotalSeconds && (
              <button
                type="button"
                onClick={() => {
                  setSimulating(false);
                  setSimRemaining(sprintTotalSeconds);
                }}
                aria-label="Reset 6-hour countdown simulation"
                className="inline-flex items-center justify-center p-1 bg-[#141A22] hover:border-[#F5C518] text-[#A5ADB8] hover:text-[#F5C518] border border-white/15 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-2.5 h-2.5" aria-hidden="true" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Digital Chronograph Readout */}
      <div
        className="grid grid-cols-3 gap-2 text-center"
        aria-live="off"
        aria-label="Six-hour mission countdown timer"
      >
        {[
          { value: pad2(displayHours), unit: 'HRS' },
          { value: pad2(breakdown.minutes), unit: 'MIN' },
          { value: pad2(breakdown.seconds), unit: 'SEC' },
        ].map((segment) => (
          <div
            key={segment.unit}
            className="bg-[#10151B] border border-white/10 py-2 px-1"
          >
            <span className="block font-mono-tech text-xl sm:text-2xl font-bold tracking-[0.08em] text-[#F5F5F5] tabular-nums">
              {segment.value}
            </span>
            <span className="block font-mono-tech text-[9px] tracking-[0.2em] text-[#68727E] mt-0.5">
              {segment.unit}
            </span>
          </div>
        ))}
      </div>

      {/* Progress Bar & Status Note */}
      <div className="mt-3">
        <div className="h-[2px] w-full bg-white/10 overflow-hidden">
          <div
            className="h-full bg-[#F5C518] transition-all duration-500"
            style={{ width: `${Math.min(100, Math.max(0, progressPct))}%` }}
          />
        </div>
        <p className="mt-2 font-mono-tech text-[9px] sm:text-[10px] tracking-[0.14em] text-[#A5ADB8] uppercase">
          {subNote}
        </p>
      </div>
    </div>
  );
};
