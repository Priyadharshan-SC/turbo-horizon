import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export const FinalCTA: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();

  const handleJoinClick = () => {
    if (eventConfig.registrationUrl && eventConfig.registrationUrl.trim().length > 0) {
      window.open(eventConfig.registrationUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    const regEl = document.querySelector('#registration');
    if (regEl) {
      regEl.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <section className="relative py-28 sm:py-36 bg-[#080A0D] border-t border-white/10 overflow-hidden">
      {/* Dark Skyline Atmospheric Layer */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        <img
          src={eventConfig.hero.backgroundImage}
          alt=""
          loading="lazy"
          className="w-full h-full object-cover object-bottom opacity-35 scale-x-[-1]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080A0D] via-[#080A0D]/75 to-[#080A0D]" />
        {/* Strong Central Yellow Searchlight Beam */}
        <div
          className="absolute inset-x-0 bottom-0 h-full mx-auto w-[460px] max-w-full"
          style={{
            background:
              'conic-gradient(from 168deg at 50% 105%, transparent 0deg, rgba(245, 197, 24, 0.17) 10deg, rgba(245, 197, 24, 0.06) 20deg, transparent 30deg)',
            filter: 'blur(12px)',
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,197,24,0.08),transparent_65%)]" />
        <div className="absolute inset-0 bg-tactical-grid opacity-30" />
      </div>

      <motion.div
        initial={reducedMotion ? undefined : { opacity: 0, y: 22 }}
        whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        <div className="inline-flex items-center gap-3 mb-6">
          <span className="h-px w-8 bg-[#F5C518]" aria-hidden="true" />
          <span className="font-mono-tech text-xs tracking-[0.26em] text-[#F5C518] uppercase">
            FINAL SIGNAL // {eventConfig.protocolName}
          </span>
          <span className="h-px w-8 bg-[#F5C518]" aria-hidden="true" />
        </div>

        <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-[0.04em] uppercase text-[#F5F5F5] leading-[0.95]">
          <span className="block">{eventConfig.finalCta.headingLine1}</span>
          <span className="block text-[#F5C518] mt-1">
            {eventConfig.finalCta.headingLine2}
          </span>
        </h2>

        <p className="mt-6 text-base sm:text-xl text-[#A5ADB8] max-w-2xl mx-auto leading-relaxed">
          {eventConfig.finalCta.supportingText}
        </p>

        <div className="mt-9 flex justify-center">
          <button
            type="button"
            onClick={handleJoinClick}
            className="inline-flex items-center justify-center gap-3 px-8 py-[1.125rem] bg-[#F5C518] hover:bg-[#D8A900] text-[#080A0D] font-mono-tech text-xs sm:text-sm font-bold tracking-[0.18em] uppercase transition-all btn-sweep shadow-[0_0_36px_rgba(245,197,24,0.28)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080A0D]"
          >
            <span>{eventConfig.finalCta.ctaLabel}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-8 font-mono-tech text-[11px] sm:text-xs tracking-[0.26em] text-[#68727E] uppercase">
          {eventConfig.finalCta.secondaryText}
        </p>
      </motion.div>
    </section>
  );
};
