import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Clock, Code2, Cpu, Eye, X } from 'lucide-react';
import { eventConfig, type TimelineReleaseItem } from '../config/eventConfig';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import {
  computeCountdown,
  formatTargetDate,
  getReleaseTargetMs,
  pad2,
} from '../utils/countdown';

interface StatementModalProps {
  statement: TimelineReleaseItem | null;
  onClose: () => void;
}

export const StatementModal: React.FC<StatementModalProps> = ({
  statement,
  onClose,
}) => {
  const reducedMotion = usePrefersReducedMotion();
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    if (!statement) return;
    setNowMs(Date.now());
    const interval = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(interval);
  }, [statement]);

  useEffect(() => {
    if (!statement) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [statement, onClose]);

  const targetMs = statement
    ? getReleaseTargetMs(
        eventConfig.eventYear,
        eventConfig.eventStartIso,
        statement.daysBeforeEvent,
        statement.releaseOverrideIso
      )
    : 0;

  const countdown = statement
    ? computeCountdown(targetMs, nowMs)
    : { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: false };

  const Icon = statement?.id === 'hardware' ? Cpu : Code2;

  return (
    <AnimatePresence>
      {statement && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="statement-modal-title"
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#040608]/85 backdrop-blur-md"
            aria-hidden="true"
          />

          <motion.div
            initial={
              reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }
            }
            animate={
              reducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }
            }
            exit={
              reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }
            }
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl bg-[#0D1117] border border-[#F5C518]/50 p-6 sm:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.85),0_0_45px_rgba(245,197,24,0.12)] tactical-corners"
          >
            {/* Preview Banner */}
            <div className="mb-5 flex items-center justify-between gap-3 bg-[#F5C518]/12 border border-[#F5C518]/45 px-3.5 py-2">
              <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.18em] text-[#F5C518] uppercase">
                <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>PREVIEW // STATEMENT RELEASE STATUS</span>
              </div>
              <span
                className={`px-2 py-0.5 font-mono-tech text-[10px] font-bold tracking-[0.16em] uppercase ${
                  countdown.isComplete
                    ? 'bg-[#55C58B]/20 text-[#55C58B] border border-[#55C58B]/45'
                    : 'bg-[#F5C518] text-[#080A0D]'
                }`}
              >
                {countdown.isComplete ? 'RELEASED' : 'UPCOMING'}
              </span>
            </div>

            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 flex items-center justify-center border border-[#F5C518]/40 bg-[#141A22]">
                  <Icon className="w-5 h-5 text-[#F5C518]" aria-hidden="true" />
                </div>
                <div>
                  <span className="block font-mono-tech text-[10px] tracking-[0.2em] text-[#3478A8] uppercase">
                    {statement.code}
                  </span>
                  <h2
                    id="statement-modal-title"
                    className="font-display text-2xl sm:text-3xl font-bold tracking-[0.04em] text-[#F5F5F5] uppercase mt-0.5"
                  >
                    {statement.category}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close statement preview modal"
                className="w-9 h-9 flex items-center justify-center border border-white/15 bg-[#141A22] text-[#A5ADB8] hover:border-[#F5C518] hover:text-[#F5C518] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Release Window */}
            <div className="mt-5 bg-[#141A22] border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="block font-mono-tech text-[10px] tracking-[0.2em] text-[#68727E] uppercase">
                  RELEASE WINDOW
                </span>
                <span className="mt-1 block font-display text-xl font-bold tracking-[0.04em] text-[#F5C518] uppercase">
                  {statement.windowHighlight}
                </span>
              </div>
              <div className="sm:text-right">
                <span className="block font-mono-tech text-[10px] tracking-[0.2em] text-[#68727E] uppercase">
                  SCHEDULED DATE
                </span>
                <span className="mt-1 block font-mono-tech text-xs sm:text-sm font-semibold text-[#F5F5F5]">
                  {formatTargetDate(targetMs)}
                </span>
              </div>
            </div>

            {/* Countdown or Released Readout */}
            <div className="mt-5">
              <div className="flex items-center gap-2 mb-3 font-mono-tech text-[10px] tracking-[0.2em] text-[#A5ADB8] uppercase">
                <Clock className="w-3.5 h-3.5 text-[#F5C518]" aria-hidden="true" />
                <span>
                  {countdown.isComplete
                    ? 'STATEMENT RELEASE WINDOW REACHED'
                    : 'TIME REMAINING UNTIL STATEMENT RELEASE'}
                </span>
              </div>

              {countdown.isComplete ? (
                <div className="bg-[#55C58B]/10 border border-[#55C58B]/45 p-5 flex items-center justify-center gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-[#55C58B]"
                    aria-hidden="true"
                  />
                  <span className="font-display text-2xl sm:text-3xl font-bold tracking-[0.08em] text-[#55C58B] uppercase">
                    RELEASED
                  </span>
                </div>
              ) : (
                <div className="grid grid-cols-4 gap-2.5 text-center">
                  {[
                    { value: pad2(countdown.days), label: 'DAYS', accent: false },
                    { value: pad2(countdown.hours), label: 'HRS', accent: false },
                    { value: pad2(countdown.minutes), label: 'MIN', accent: false },
                    { value: pad2(countdown.seconds), label: 'SEC', accent: true },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className={`bg-[#080A0D] border py-3 px-1 ${
                        unit.accent ? 'border-[#F5C518]/55' : 'border-white/12'
                      }`}
                    >
                      <span
                        className={`block font-display text-2xl sm:text-3xl font-bold tracking-[0.06em] tabular-nums ${
                          unit.accent ? 'text-[#F5C518]' : 'text-[#F5F5F5]'
                        }`}
                      >
                        {unit.value}
                      </span>
                      <span className="block font-mono-tech text-[9px] tracking-[0.2em] text-[#68727E] mt-1">
                        {unit.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Honest Preview Clarification */}
            <div className="mt-6 bg-[#10151B] border-l-2 border-[#F5C518] px-4 py-3 text-xs sm:text-[13px] text-[#A5ADB8] leading-relaxed">
              <strong className="text-[#F5F5F5] font-semibold">
                Statement Preview:
              </strong>{' '}
              Actual problem statements are not published in this preview modal.
              Once released {statement.windowHighlight.toLowerCase()}, registered
              teams receive the verified problem briefs to begin building prior to
              the hackathon.
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
