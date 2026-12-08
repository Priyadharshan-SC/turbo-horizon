import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Cpu, Trophy, Users } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { SectionHeader } from './SectionHeader';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { NocturnalBatSilhouettes } from './GothamVisuals';

const panelIcons = [Clock, Users, Cpu, Trophy];

export const MissionBriefing: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="overview"
      className="scroll-mt-20 horizon-divider relative py-16 sm:py-20 lg:py-24 bg-[#080A0D] overflow-hidden"
    >
      {/* Neo-Noir Gotham Sentinel & Gargoyle Backdrop */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        <img
          src={eventConfig.hero.sentinelImage}
          alt="Dark caped knight perched on a gothic gargoyle overlooking a misty nocturnal city skyline"
          loading="lazy"
          className="w-full h-full object-cover object-[78%_28%] opacity-65 brightness-110 contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080A0D]/90 via-[#080A0D]/55 to-[#080A0D]/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080A0D]/85 via-transparent to-[#080A0D]/90" />
        <div className="absolute inset-0 bg-tactical-grid opacity-35" />
        <NocturnalBatSilhouettes density="subtle" />
      </div>

      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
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
                className="group tactical-corners amber-edge-glow relative bg-[#141A22] hover:bg-[#1A222C] border border-white/10 hover:border-[#F5C518]/65 hover:-translate-y-1 p-6 transition-all duration-300"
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
