import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Check,
  Coffee,
  QrCode,
  ShieldCheck,
  Users,
  Utensils,
  Wallet,
} from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { SectionHeader } from './SectionHeader';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import {
  BatSignalProjection,
  NocturnalBatSilhouettes,
} from './GothamVisuals';

const perkIcons = [Utensils, Coffee, Award];

interface RegistrationSectionProps {
  onOpenRegistration: () => void;
}

export const RegistrationSection: React.FC<RegistrationSectionProps> = ({
  onOpenRegistration,
}) => {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="registration"
      className="scroll-mt-20 horizon-divider relative py-16 sm:py-20 lg:py-24 bg-[#080A0D] overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        <img
          src={eventConfig.hero.rooftopImage}
          alt=""
          loading="lazy"
          className="w-full h-full object-cover object-bottom opacity-45 brightness-110 grayscale-[65%] contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080A0D]/90 via-[#080A0D]/55 to-[#080A0D]/90" />
        <div className="absolute inset-0 bg-tactical-grid opacity-40" />
        <BatSignalProjection
          variant="watermark"
          size={380}
          className="hidden lg:flex absolute -top-6 right-12"
        />
        <NocturnalBatSilhouettes density="subtle" />
      </div>

      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
        <SectionHeader
          label="05 / RECRUITMENT PROTOCOL"
          heading={'GOTHAM IS CALLING.\nWILL YOU ANSWER?'}
          description="Review enlistment rules, operative fees, and squad configuration before deployment."
          className="mb-14"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 7 Columns: Fee, Team Config & Important Rules */}
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            {/* Key Metric Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="bg-[#141A22] border border-white/10 p-6 tactical-corners amber-edge-glow">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono-tech text-[11px] tracking-[0.2em] text-[#F5C518] uppercase">
                    REGISTRATION FEE
                  </span>
                  <Wallet className="w-4 h-4 text-[#F5C518]" aria-hidden="true" />
                </div>
                <div className="font-display text-3xl sm:text-4xl font-bold tracking-[0.03em] text-[#F5F5F5] uppercase">
                  ₹500
                </div>
                <p className="mt-1.5 text-sm text-[#A5ADB8]">
                  {eventConfig.registration.fee}
                </p>
              </div>

              <div className="bg-[#141A22] border border-white/10 p-6 tactical-corners amber-edge-glow">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono-tech text-[11px] tracking-[0.2em] text-[#F5C518] uppercase">
                    TEAM CONFIGURATION
                  </span>
                  <Users className="w-4 h-4 text-[#F5C518]" aria-hidden="true" />
                </div>
                <div className="font-display text-3xl sm:text-4xl font-bold tracking-[0.03em] text-[#F5F5F5] uppercase">
                  02 – 04 MEMBERS
                </div>
                <p className="mt-1.5 text-sm text-[#A5ADB8]">
                  {eventConfig.registration.teamSize.label}
                </p>
              </div>
            </div>

            {/* Important Registration Rules */}
            <div className="bg-[#141A22] border border-white/10 p-6 sm:p-8 flex-1 amber-edge-glow">
              <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-white/10">
                <ShieldCheck className="w-4 h-4 text-[#F5C518]" aria-hidden="true" />
                <h3 className="font-mono-tech text-xs tracking-[0.2em] text-[#F5C518] uppercase">
                  IMPORTANT REGISTRATION RULES
                </h3>
              </div>

              <ul className="space-y-3.5">
                {eventConfig.registration.rules.map((rule) => (
                  <li
                    key={rule}
                    className="flex items-start gap-3 text-sm sm:text-[15px] text-[#A5ADB8]"
                  >
                    <span className="mt-1 w-4 h-4 shrink-0 flex items-center justify-center border border-[#F5C518]/50 bg-[#F5C518]/10">
                      <Check className="w-2.5 h-2.5 text-[#F5C518]" aria-hidden="true" />
                    </span>
                    <span className="text-[#F5F5F5]/90 leading-relaxed">{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right 5 Columns: Perks & Operative Registration Panel */}
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5 flex flex-col justify-between bg-[#10151B] border border-white/[0.12] p-6 sm:p-8 amber-edge-glow"
          >
            <div>
              <div className="font-mono-tech text-xs tracking-[0.2em] text-[#F5C518] uppercase pb-4 mb-5 border-b border-white/10">
                PERKS INCLUDED
              </div>

              <ul className="space-y-4">
                {eventConfig.registration.perks.map((perk, idx) => {
                  const Icon = perkIcons[idx % perkIcons.length];
                  return (
                    <li
                      key={perk}
                      className="flex items-center gap-3.5 bg-[#141A22] border border-white/[0.08] px-4 py-3.5"
                    >
                      <div className="w-9 h-9 shrink-0 flex items-center justify-center border border-[#F5C518]/35 bg-[#F5C518]/10">
                        <Icon className="w-4 h-4 text-[#F5C518]" aria-hidden="true" />
                      </div>
                      <span className="text-sm sm:text-[15px] text-[#F5F5F5]">
                        {perk}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Active Operative Registration Modal Trigger */}
            <div className="mt-8 pt-6 border-t border-white/10 space-y-3">
              <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.18em] text-[#A5ADB8]">
                <span className="inline-flex items-center gap-2 text-[#55C58B]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#55C58B]" aria-hidden="true" />
                  REGISTRATION OPEN
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#F5C518]">
                  <QrCode className="w-3.5 h-3.5" aria-hidden="true" />
                  QR & DIRECT LINK
                </span>
              </div>

              <button
                type="button"
                onClick={onOpenRegistration}
                className="w-full inline-flex items-center justify-center gap-3 px-6 py-4 bg-[#F5C518] hover:bg-[#FFE047] text-[#080A0D] font-mono-tech text-xs sm:text-sm font-bold tracking-[0.16em] uppercase transition-all btn-sweep shadow-[0_0_28px_rgba(245,197,24,0.28)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5]"
              >
                <span>{eventConfig.registration.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
