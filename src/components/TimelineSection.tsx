import React from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  CheckCircle2,
  Code2,
  Cpu,
  LockKeyhole,
  Layers,
  ShieldAlert,
} from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { SectionHeader } from './SectionHeader';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { BatSignalProjection } from './GothamVisuals';

export const TimelineSection: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();
  return (
    <section
      id="timeline"
      className="scroll-mt-20 horizon-divider relative py-16 sm:py-20 lg:py-24 bg-[#080A0D] overflow-hidden"
    >
      {/* Nocturnal Gotham Art Deco Tower Backdrop */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        <img
          src={eventConfig.hero.towerImage}
          alt=""
          loading="lazy"
          className="w-full h-full object-cover object-right opacity-45 brightness-110 grayscale-[60%] contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080A0D]/90 via-[#080A0D]/55 to-[#080A0D]/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080A0D] via-transparent to-[#080A0D]" />
        <div className="absolute inset-0 bg-tactical-grid opacity-40" />
        <BatSignalProjection
          variant="watermark"
          size={380}
          className="hidden lg:flex absolute top-28 right-10"
        />
      </div>

      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
        <SectionHeader
          label="03 / OPERATION TIMELINE"
          heading={'EVERY SECOND\nCOUNTS.'}
          description="Start 18 hours of online development when you register. Bring your working project to KPRIET on 06 February 2027 for six hours of demos, improvements and judging."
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
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {eventConfig.timeline.phaseA.categories.map(({ id, title }) => {
              const Icon = id === 'hardware' ? Cpu : Code2;
              return (
                <article
                  key={id}
                  className="relative isolate overflow-hidden border border-white/15 border-l-2 border-l-[#F5C518] bg-gradient-to-br from-[#1A222C] to-[#080A0D] p-5 sm:p-7"
                >
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1}
                    className="absolute -bottom-10 -right-6 -z-10 h-48 w-48 -rotate-12 text-white/[0.055]"
                  />
                  <div className="flex items-center justify-between gap-3">
                    <Icon aria-hidden="true" className="h-8 w-8 text-[#F5C518]" />
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#F5C518]/30 bg-[#F5C518]/5 px-3 py-1.5 font-mono-tech text-xs uppercase tracking-widest text-[#F5C518]">
                      <LockKeyhole aria-hidden="true" className="h-3.5 w-3.5" />
                      Coming soon
                    </span>
                  </div>
                  <h4 className="mt-6 font-display text-3xl font-bold uppercase tracking-wide text-white">
                    {title}
                  </h4>
                  <p className="mt-1 text-base text-slate-300">
                    Problem statements will be revealed soon.
                  </p>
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

        {/* HACKATHON EXECUTION DETAILED PHASES */}
        <div className="mt-12 relative pl-6 sm:pl-10 space-y-8">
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
                ON-SITE EVALUATION • 6 HOURS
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
    </section>
  );
};
