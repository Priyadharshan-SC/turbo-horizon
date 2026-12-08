import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  Code2,
  Cpu,
  Eye,
  Layers,
  ShieldAlert,
} from 'lucide-react';
import {
  eventConfig,
  type TimelineReleaseItem,
} from '../config/eventConfig';
import { SectionHeader } from './SectionHeader';
import { StatementModal } from './StatementModal';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import {
  computeCountdown,
  formatTargetDate,
  getReleaseTargetMs,
  pad2,
} from '../utils/countdown';

export const TimelineSection: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [activeStatement, setActiveStatement] =
    useState<TimelineReleaseItem | null>(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      id="timeline"
      className="scroll-mt-20 horizon-divider relative py-16 sm:py-20 lg:py-24 bg-[#080A0D] overflow-hidden"
    >
      <div className="absolute inset-0 bg-tactical-grid opacity-25 pointer-events-none" />

      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
        <SectionHeader
          label="03 / OPERATION TIMELINE"
          heading={'EVERY SECOND\nCOUNTS.'}
          description="Advance problem statements enable teams to build before arrival, refine from evaluator feedback, and compete at peak execution."
          className="mb-14"
        />

        {/* PHASE A — PRE-EVENT INTELLIGENCE */}
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55 }}
          className="bg-[#10151B] border border-[#F5C518]/35 p-6 sm:p-8 lg:p-10 tactical-corners amber-edge-glow"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-7 border-b border-white/10">
            <div>
              <span className="font-mono-tech text-xs tracking-[0.22em] text-[#F5C518] uppercase">
                {eventConfig.timeline.phaseA.code}
              </span>
              <h3 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-[0.04em] text-[#F5F5F5] uppercase">
                {eventConfig.timeline.phaseA.title}
              </h3>
            </div>
            <span className="px-3.5 py-1.5 bg-[#141A22] border border-[#F5C518]/45 font-mono-tech text-[11px] tracking-[0.18em] text-[#F5C518] uppercase">
              PRE-HACKATHON RELEASE WINDOWS
            </span>
          </div>

          {/* Hardware vs Software Prominent Countdown Release Panels */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {eventConfig.timeline.phaseA.releases.map((rel) => {
              const isHardware = rel.id === 'hardware';
              const Icon = isHardware ? Cpu : Code2;
              const targetMs = getReleaseTargetMs(
                eventConfig.eventYear,
                eventConfig.eventStartIso,
                rel.daysBeforeEvent,
                rel.releaseOverrideIso
              );
              const countdown = computeCountdown(targetMs, nowMs);

              return (
                <article
                  key={rel.id}
                  className={`relative flex flex-col justify-between bg-[#141A22] border p-6 sm:p-7 transition-all duration-300 ${
                    isHardware
                      ? 'border-[#F5C518]/50 hover:border-[#F5C518]'
                      : 'border-[#3478A8]/55 hover:border-[#F5C518]'
                  }`}
                >
                  {/* Top Category Bar */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-10 h-10 flex items-center justify-center border ${
                            isHardware
                              ? 'border-[#F5C518]/50 bg-[#F5C518]/12 text-[#F5C518]'
                              : 'border-[#3478A8]/60 bg-[#3478A8]/15 text-[#F5C518]'
                          }`}
                        >
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="block font-mono-tech text-[10px] tracking-[0.2em] text-[#A5ADB8]">
                            {rel.code}
                          </span>
                          <h4 className="font-display text-2xl sm:text-[26px] font-bold tracking-[0.04em] text-[#F5F5F5] uppercase leading-tight">
                            {rel.category}
                          </h4>
                        </div>
                      </div>

                      <span
                        className={`px-2.5 py-1 font-mono-tech text-[10px] font-bold tracking-[0.18em] uppercase ${
                          countdown.isComplete
                            ? 'bg-[#55C58B]/20 text-[#55C58B] border border-[#55C58B]/45'
                            : 'bg-[#F5C518] text-[#080A0D]'
                        }`}
                      >
                        {countdown.isComplete ? 'RELEASED' : 'UPCOMING'}
                      </span>
                    </div>

                    {/* Bold, Oversized Yellow Release Period Highlight */}
                    <div className="my-4 bg-[#080A0D] border-l-4 border-[#F5C518] px-4 py-3.5">
                      <span className="block font-mono-tech text-[10px] tracking-[0.2em] text-[#A5ADB8] uppercase">
                        STATEMENT RELEASE SCHEDULE
                      </span>
                      <div className="mt-1 font-display text-2xl sm:text-3xl md:text-[2rem] font-bold tracking-[0.04em] text-[#F5C518] uppercase leading-none">
                        {rel.windowHighlight}
                      </div>
                      <span className="mt-2 block font-mono-tech text-[11px] tracking-[0.14em] text-[#D0D6DF]">
                        TARGET DATE: {formatTargetDate(targetMs).toUpperCase()}
                      </span>
                    </div>

                    {/* Inline Countdown Timer Display */}
                    {countdown.isComplete ? (
                      <div className="mb-5 bg-[#55C58B]/10 border border-[#55C58B]/40 py-3 px-4 text-center font-mono-tech text-xs font-bold tracking-[0.2em] text-[#55C58B] uppercase">
                        STATUS: RELEASED
                      </div>
                    ) : (
                      <div
                        className="mb-5 grid grid-cols-4 gap-2 text-center"
                        aria-live="off"
                      >
                        {[
                          { v: pad2(countdown.days), l: 'DAYS' },
                          { v: pad2(countdown.hours), l: 'HRS' },
                          { v: pad2(countdown.minutes), l: 'MIN' },
                          { v: pad2(countdown.seconds), l: 'SEC' },
                        ].map((unit) => (
                          <div
                            key={unit.l}
                            className="bg-[#0B0E13] border border-white/10 py-2 px-1"
                          >
                            <span className="block font-display text-xl sm:text-2xl font-bold text-[#F5F5F5] tabular-nums leading-none">
                              {unit.v}
                            </span>
                            <span className="block font-mono-tech text-[9px] tracking-[0.18em] text-[#68727E] mt-1">
                              {unit.l}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    <p className="text-sm text-[#A5ADB8] mb-5">{rel.detail}</p>
                  </div>

                  {/* Preview Statement Action Button */}
                  <button
                    type="button"
                    onClick={() => setActiveStatement(rel)}
                    className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 bg-[#080A0D] hover:bg-[#F5C518] border border-[#F5C518]/65 text-[#F5C518] hover:text-[#080A0D] font-mono-tech text-xs font-bold tracking-[0.16em] uppercase transition-all btn-sweep cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]"
                  >
                    <Eye className="w-4 h-4" aria-hidden="true" />
                    <span>{rel.buttonLabel}</span>
                  </button>
                </article>
              );
            })}
          </div>
        </motion.div>

        {/* MANDATORY PRE-HACKATHON BUILD WARNING (IMPOSSIBLE TO MISS) */}
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          role="alert"
          className="mt-12 relative bg-[#F5C518] text-[#080A0D] p-6 sm:p-8 lg:p-10 shadow-[0_0_55px_rgba(245,197,24,0.28)]"
        >
          <div className="flex flex-col lg:flex-row lg:items-center gap-6">
            <div className="w-14 h-14 sm:w-16 sm:h-16 shrink-0 flex items-center justify-center bg-[#080A0D] text-[#F5C518]">
              <AlertTriangle className="w-8 h-8 sm:w-9 sm:h-9" aria-hidden="true" />
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-2xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-[0.03em] uppercase leading-[1.02]">
                {eventConfig.timeline.executionWarning.heading}
              </h3>

              <p className="text-base sm:text-lg font-medium text-[#080A0D]/90 max-w-4xl leading-relaxed">
                {eventConfig.timeline.executionWarning.support}
              </p>

              <p className="inline-block bg-[#080A0D] text-[#F5C518] px-4 py-2 font-display text-lg sm:text-2xl font-bold tracking-[0.05em] uppercase">
                {eventConfig.timeline.executionWarning.emphasis}
              </p>
            </div>
          </div>
        </motion.div>

        {/* VISUAL 4-STAGE WORKFLOW DISTINCTION STRIP */}
        <div className="mt-12">
          <div className="mb-4 font-mono-tech text-xs tracking-[0.22em] text-[#F5C518] uppercase">
            EXECUTION SEQUENCE // AT A GLANCE
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch">
            {eventConfig.timeline.workflowSteps.map((item, idx) => (
              <div key={item.step} className="relative flex items-stretch gap-3">
                <div
                  className={`flex-1 p-5 border flex flex-col justify-between ${
                    item.tone === 'warning'
                      ? 'bg-[#1A160B] border-[#F5C518]'
                      : item.tone === 'highlight'
                      ? 'bg-[#141A22] border-[#F5C518]/65'
                      : 'bg-[#10151B] border-white/15'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2 py-0.5 bg-[#F5C518] text-[#080A0D] font-mono-tech text-[11px] font-bold tracking-[0.16em]">
                      STEP {item.step}
                    </span>
                    {idx < eventConfig.timeline.workflowSteps.length - 1 && (
                      <ArrowRight
                        className="hidden xl:block w-4 h-4 text-[#F5C518]"
                        aria-hidden="true"
                      />
                    )}
                    {idx < eventConfig.timeline.workflowSteps.length - 1 && (
                      <ArrowDown
                        className="xl:hidden w-4 h-4 text-[#F5C518]"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  <div>
                    <h4 className="font-display text-lg sm:text-xl font-bold tracking-[0.04em] text-[#F5C518] uppercase">
                      {item.stage}:
                    </h4>
                    <p className="mt-1.5 text-sm sm:text-[15px] font-medium text-[#F5F5F5] leading-snug">
                      {item.summary}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* HACKATHON EXECUTION DETAILED PHASES */}
        <div className="mt-14 relative pl-6 sm:pl-10 space-y-8">
          <div
            className="absolute left-2.5 sm:left-4 top-2 bottom-4 w-px bg-gradient-to-b from-[#F5C518] via-white/25 to-[#F5C518]/50"
            aria-hidden="true"
          />

          <div className="relative flex items-center gap-3">
            <div
              className="absolute -left-6 sm:-left-10 w-5 h-5 sm:w-8 sm:h-8 flex items-center justify-center bg-[#080A0D] border border-[#F5C518]"
              aria-hidden="true"
            >
              <span className="w-2 h-2 bg-[#F5C518]" />
            </div>
            <div>
              <span className="font-mono-tech text-xs tracking-[0.22em] text-[#F5C518] uppercase">
                ON-SITE PROTOCOL
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[0.05em] text-[#F5F5F5] uppercase">
                HACKATHON EVALUATION WORKFLOW
              </h3>
            </div>
          </div>

          {eventConfig.timeline.phaseB.map((stage, index) => (
            <motion.article
              key={stage.id}
              initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="relative bg-[#141A22] border border-white/12 hover:border-[#F5C518]/45 transition-colors p-6 sm:p-8 amber-edge-glow"
            >
              {/* Connector Tick & Stage Number Node */}
              <div
                className="absolute -left-6 sm:-left-10 top-7 w-5 h-5 sm:w-8 sm:h-8 flex items-center justify-center bg-[#141A22] border border-[#F5C518] font-mono-tech text-[10px] font-bold text-[#F5C518]"
                aria-hidden="true"
              >
                0{index + 1}
              </div>
              <span
                className="hidden sm:block absolute -left-2 top-11 w-2 h-px bg-[#F5C518]/60"
                aria-hidden="true"
              />

              <div className="flex flex-wrap items-start justify-between gap-4 pb-5 mb-5 border-b border-white/10">
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="font-mono-tech text-xs tracking-[0.2em] text-[#F5C518]">
                      {stage.code}
                    </span>
                    <span className="text-white/20" aria-hidden="true">
                      /
                    </span>
                    <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[#A5ADB8]">
                      {stage.timing}
                    </span>
                  </div>
                  <h4 className="font-display text-2xl sm:text-3xl font-bold tracking-[0.04em] text-[#F5F5F5] uppercase">
                    {stage.title}
                  </h4>
                </div>

                {stage.highlightBadge && (
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#1A222C] border border-[#F5C518]/45 font-mono-tech text-[10px] sm:text-[11px] tracking-[0.16em] text-[#F5C518] uppercase">
                    <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                    {stage.highlightBadge}
                  </span>
                )}
              </div>

              {stage.summary && (
                <p className="mb-4 font-mono-tech text-xs sm:text-sm tracking-[0.14em] text-[#F5C518] uppercase">
                  {stage.summary}
                </p>
              )}

              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {stage.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#D0D6DF]"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#F5C518] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {stage.criticalNote && (
                <div
                  role="note"
                  className="mt-6 flex items-center gap-3.5 bg-[#F5C518]/15 border-2 border-[#F5C518] px-5 py-4"
                >
                  <AlertTriangle
                    className="w-6 h-6 text-[#F5C518] shrink-0"
                    aria-hidden="true"
                  />
                  <p className="font-display text-lg sm:text-xl font-bold tracking-[0.04em] text-[#F5C518] uppercase">
                    {stage.criticalNote}
                  </p>
                </div>
              )}
            </motion.article>
          ))}
        </div>

        {/* Final Emphasis Banner */}
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mt-14 relative bg-[#141A22] border-2 border-[#F5C518] p-6 sm:p-8 lg:p-10 shadow-[0_0_48px_rgba(245,197,24,0.14)]"
        >
          <div className="flex flex-col md:flex-row md:items-center gap-5">
            <div className="w-12 h-12 shrink-0 flex items-center justify-center bg-[#F5C518] text-[#080A0D]">
              <ShieldAlert className="w-7 h-7" aria-hidden="true" />
            </div>
            <div>
              <span className="block font-mono-tech text-[10px] tracking-[0.24em] text-[#F5C518] uppercase mb-1.5">
                CORE OPERATION RULE
              </span>
              <p className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-bold tracking-[0.04em] text-[#F5F5F5] uppercase leading-snug">
                {eventConfig.timeline.technicalNotice}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Interactive Hardware / Software Statement Preview Modal */}
      <StatementModal
        statement={activeStatement}
        onClose={() => setActiveStatement(null)}
      />
    </section>
  );
};
