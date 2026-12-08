import React from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Code2,
  Layers,
  ShieldAlert,
  Terminal,
} from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { SectionHeader } from './SectionHeader';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export const TimelineSection: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();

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
          description="From advance problem statement intelligence to final venue evaluation—execute with precision across both operational phases."
          className="mb-16"
        />

        {/* Vertical Timeline Backbone */}
        <div className="relative pl-6 sm:pl-10 space-y-14">
          {/* Connecting Vertical Spine */}
          <div
            className="absolute left-2.5 sm:left-4 top-2 bottom-4 w-px bg-gradient-to-b from-[#F5C518] via-white/25 to-[#F5C518]/40"
            aria-hidden="true"
          />

          {/* PHASE A — PRE-EVENT INTELLIGENCE */}
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="relative"
          >
            {/* Spine Node */}
            <div
              className="absolute -left-6 sm:-left-10 top-1.5 w-5 h-5 sm:w-8 sm:h-8 flex items-center justify-center bg-[#080A0D] border border-[#F5C518]"
              aria-hidden="true"
            >
              <span className="w-2 h-2 bg-[#F5C518]" />
            </div>

            <div className="bg-[#10151B] border border-white/10 p-6 sm:p-8 tactical-corners">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-white/10">
                <div>
                  <span className="font-mono-tech text-xs tracking-[0.22em] text-[#F5C518] uppercase">
                    {eventConfig.timeline.phaseA.code}
                  </span>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-[0.05em] text-[#F5F5F5] uppercase">
                    {eventConfig.timeline.phaseA.title}
                  </h3>
                </div>
                <span className="px-3 py-1 bg-[#141A22] border border-[#F5C518]/35 font-mono-tech text-[11px] tracking-[0.18em] text-[#F5C518] uppercase">
                  PRE-DEPLOYMENT WINDOW
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {eventConfig.timeline.phaseA.releases.map((rel, i) => {
                  const Icon = i === 0 ? Cpu : Code2;
                  return (
                    <div
                      key={rel.id}
                      className="bg-[#141A22] border border-white/10 hover:border-[#F5C518]/45 transition-colors p-5"
                    >
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#3478A8]">
                          {rel.code}
                        </span>
                        <Icon className="w-4 h-4 text-[#F5C518]" aria-hidden="true" />
                      </div>
                      <h4 className="font-display text-xl font-bold tracking-[0.05em] text-[#F5F5F5] uppercase">
                        {rel.category}
                      </h4>
                      <div className="mt-1.5 font-mono-tech text-xs tracking-[0.14em] text-[#F5C518]">
                        {rel.window}
                      </div>
                      <p className="mt-3 text-sm text-[#A5ADB8] leading-relaxed">
                        {rel.detail}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 flex items-start gap-3 bg-[#141A22] border-l-2 border-[#F5C518] px-4 py-3.5">
                <Terminal className="w-4 h-4 text-[#F5C518] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-sm sm:text-[15px] text-[#F5F5F5]">
                  {eventConfig.timeline.phaseA.description}
                </p>
              </div>
            </div>
          </motion.div>

          {/* PHASE B — HACKATHON EXECUTION */}
          <div className="relative space-y-8">
            <div className="flex items-center gap-3">
              <div
                className="absolute -left-6 sm:-left-10 w-5 h-5 sm:w-8 sm:h-8 flex items-center justify-center bg-[#080A0D] border border-[#F5C518]"
                aria-hidden="true"
              >
                <span className="w-2 h-2 bg-[#F5C518]" />
              </div>
              <div>
                <span className="font-mono-tech text-xs tracking-[0.22em] text-[#F5C518] uppercase">
                  PHASE B
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[0.05em] text-[#F5F5F5] uppercase">
                  HACKATHON EXECUTION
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
                className="relative bg-[#141A22] border border-white/10 hover:border-white/25 transition-colors p-6 sm:p-8"
              >
                {/* Connector Tick to Vertical Spine */}
                <span
                  className="hidden sm:block absolute -left-6 top-8 w-6 h-px bg-white/25"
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
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#1A222C] border border-[#F5C518]/40 font-mono-tech text-[10px] sm:text-[11px] tracking-[0.16em] text-[#F5C518] uppercase">
                      <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                      {stage.highlightBadge}
                    </span>
                  )}
                </div>

                {stage.summary && (
                  <p className="mb-4 text-sm sm:text-base text-[#F5F5F5] font-medium">
                    {stage.summary}
                  </p>
                )}

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {stage.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#A5ADB8]"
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
                    className="mt-6 flex items-start gap-3.5 bg-[#F5C518]/10 border border-[#F5C518]/55 px-4 py-4"
                  >
                    <AlertTriangle
                      className="w-5 h-5 text-[#F5C518] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="font-mono-tech text-xs sm:text-[13px] tracking-[0.06em] text-[#F5F5F5] leading-relaxed">
                      {stage.criticalNote}
                    </p>
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        </div>

        {/* Highlighted Technical Notice Banner */}
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mt-14 relative bg-[#141A22] border border-[#F5C518]/60 p-6 sm:p-8 shadow-[0_0_40px_rgba(245,197,24,0.08)]"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-11 h-11 shrink-0 flex items-center justify-center bg-[#F5C518] text-[#080A0D]">
                <ShieldAlert className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <span className="block font-mono-tech text-[10px] tracking-[0.24em] text-[#F5C518] uppercase mb-1">
                  MANDATORY MISSION DIRECTIVE // PRE-BUILT ENTRY
                </span>
                <p className="font-display text-xl sm:text-2xl font-bold tracking-[0.04em] text-[#F5F5F5] uppercase">
                  {eventConfig.timeline.technicalNotice}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
