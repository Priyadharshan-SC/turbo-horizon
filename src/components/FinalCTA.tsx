import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import {
  BatSignalProjection,
  BatmanSentinel,
  GothamRooftopParapet,
  NocturnalBatSilhouettes,
} from './GothamVisuals';

interface FinalCTAProps {
  onOpenRegistration: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenRegistration }) => {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section className="horizon-divider relative py-24 sm:py-32 lg:py-36 bg-[#080A0D] overflow-hidden">
      {/* Visible Nocturnal Gotham Skyline Layer */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        <img
          src={eventConfig.hero.backgroundImage}
          alt=""
          loading="lazy"
          className="w-full h-full object-cover object-bottom opacity-85 brightness-[1.35] contrast-[1.12] scale-x-[-1]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080A0D] via-[#080A0D]/35 to-[#080A0D]/80" />
        {/* Luminous Central Yellow-White Searchlight Cone */}
        <div
          className="absolute inset-x-0 bottom-0 h-full mx-auto w-[580px] max-w-full"
          style={{
            background:
              'conic-gradient(from 166deg at 50% 106%, transparent 0deg, rgba(255, 246, 200, 0.28) 10deg, rgba(245, 197, 24, 0.14) 20deg, transparent 32deg)',
            filter: 'blur(12px)',
            mixBlendMode: 'screen',
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,197,24,0.16),transparent_64%)]" />
        <div className="absolute inset-0 bg-tactical-grid opacity-30" />

        {/* Projected Bat-Signal & Nocturnal Silhouettes */}
        <BatSignalProjection
          variant="cta"
          size={300}
          className="mx-auto mt-2 opacity-90"
        />
        <NocturnalBatSilhouettes density="hero" />

        {/* Caped Batman Sentinel Perched on Rooftop Gazing at the Bat-Signal */}
        <BatmanSentinel
          className="hidden md:block absolute bottom-0 left-[2%] lg:left-[6%] xl:left-[10%] w-[240px] lg:w-[300px] h-[300px] lg:h-[370px] opacity-95"
        />

        <GothamRooftopParapet className="opacity-95" />
      </div>

      <motion.div
        initial={reducedMotion ? undefined : { opacity: 0, y: 22 }}
        whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-24 text-center"
      >
        <div className="inline-flex items-center gap-3 mb-6 px-3.5 py-1.5 bg-[#080A0D]/70 border border-[#F5C518]/35 backdrop-blur-sm">
          <span className="h-px w-6 bg-[#F5C518]" aria-hidden="true" />
          <span className="font-mono-tech text-xs tracking-[0.26em] text-[#F5C518] uppercase">
            FINAL SIGNAL // {eventConfig.protocolName}
          </span>
          <span className="h-px w-6 bg-[#F5C518]" aria-hidden="true" />
        </div>

        <h2 className="font-display text-4xl sm:text-6xl md:text-7xl xl:text-8xl font-bold tracking-[0.04em] uppercase text-[#F5F5F5] leading-[0.94] hero-text-shadow">
          <span className="block">{eventConfig.finalCta.headingLine1}</span>
          <span className="block text-[#F5C518] mt-1">
            {eventConfig.finalCta.headingLine2}
          </span>
        </h2>

        <p className="mt-6 text-base sm:text-xl text-[#D0D6DF] max-w-2xl mx-auto leading-relaxed hero-text-shadow">
          {eventConfig.finalCta.supportingText}
        </p>

        <div className="mt-9 flex justify-center">
          <button
            type="button"
            onClick={onOpenRegistration}
            className="inline-flex items-center justify-center gap-3 px-9 py-[1.125rem] bg-[#F5C518] hover:bg-[#FFE047] text-[#080A0D] font-mono-tech text-xs sm:text-sm font-bold tracking-[0.18em] uppercase transition-all btn-sweep shadow-[0_0_38px_rgba(245,197,24,0.38)] hover:shadow-[0_0_52px_rgba(245,197,24,0.58)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080A0D]"
          >
            <span>{eventConfig.finalCta.ctaLabel}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-8 font-mono-tech text-[11px] sm:text-xs tracking-[0.26em] text-[#A5ADB8] uppercase">
          {eventConfig.finalCta.secondaryText}
        </p>
      </motion.div>
    </section>
  );
};
