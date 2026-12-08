import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Cpu, Trophy, Users } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { SectionHeader } from './SectionHeader';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const panelIcons = [Clock, Users, Cpu, Trophy];

export const MissionBriefing: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="overview"
      className="scroll-mt-20 relative py-20 sm:py-28 bg-[#080A0D] border-t border-white/10 overflow-hidden"
    >
      {/* Subtle Background Grid */}
      <div className="absolute inset-0 bg-tactical-grid opacity-30 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-[#F5C518]/40 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6">
            <SectionHeader
              label="01 / MISSION BRIEFING"
              heading={'THE CITY NEEDS\nYOUR INTELLIGENCE.'}
            />
          </div>

          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-6 space-y-4 lg:pt-8"
          >
            <p className="text-base sm:text-lg text-[#F5F5F5]/90 leading-relaxed">
              Turbo Horizon 1.0 is an intensive six-hour innovation hackathon where
              student innovators, developers and creative thinkers collaborate to
              transform ideas into impactful solutions.
            </p>
            <p className="text-base sm:text-lg text-[#A5ADB8] leading-relaxed">
              Participants will work on organizer-provided problem statements and
              develop working solutions under time constraints.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4 font-mono-tech text-xs tracking-[0.18em] text-[#68727E]">
              <span className="text-[#F5C518]">DIRECTIVE // 01</span>
              <span>SOLVE ORGANIZER-ASSIGNED CHALLENGES</span>
            </div>
          </motion.div>
        </div>

        {/* Four Tactical Information Panels */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {eventConfig.briefingPanels.map((panel, index) => {
            const Icon = panelIcons[index % panelIcons.length];
            return (
              <motion.article
                key={panel.code}
                initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group tactical-corners relative bg-[#141A22] hover:bg-[#1A222C] border border-white/10 hover:border-[#F5C518]/50 p-6 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono-tech text-[11px] tracking-[0.22em] text-[#68727E] group-hover:text-[#F5C518] transition-colors">
                    {panel.code}
                  </span>
                  <div className="w-10 h-10 flex items-center justify-center border border-white/10 bg-[#10151B] group-hover:border-[#F5C518]/50 group-hover:bg-[#F5C518]/10 transition-colors">
                    <Icon
                      className="w-5 h-5 text-[#F5C518] transition-transform duration-300 group-hover:scale-110"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div className="font-mono-tech text-[10px] tracking-[0.2em] text-[#3478A8] uppercase mb-1.5">
                  {panel.label}
                </div>

                <h3 className="font-display text-2xl sm:text-[26px] font-bold tracking-[0.04em] text-[#F5F5F5] uppercase leading-tight">
                  {panel.value}
                </h3>

                <p className="mt-3 text-sm text-[#A5ADB8] leading-relaxed">
                  {panel.detail}
                </p>

                {/* Hover accent bar */}
                <div
                  className="mt-6 h-[2px] w-10 bg-white/15 group-hover:w-full group-hover:bg-[#F5C518] transition-all duration-300"
                  aria-hidden="true"
                />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
