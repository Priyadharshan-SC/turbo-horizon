import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Shield } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { SectionHeader } from './SectionHeader';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import {
  BatSignalProjection,
  NocturnalBatSilhouettes,
} from './GothamVisuals';

interface AnimatedAmountProps {
  target: number;
  inView: boolean;
  reducedMotion: boolean;
}

const AnimatedAmount: React.FC<AnimatedAmountProps> = ({
  target,
  inView,
  reducedMotion,
}) => {
  const [displayValue, setDisplayValue] = useState(
    reducedMotion ? target : 0
  );

  useEffect(() => {
    if (reducedMotion) {
      setDisplayValue(target);
      return;
    }
    if (!inView) return;

    let frameId = 0;
    const duration = 1200;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(target * eased));

      if (progress < 1) {
        frameId = window.requestAnimationFrame(step);
      }
    };

    frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, [inView, target, reducedMotion]);

  return <span>₹{displayValue.toLocaleString('en-IN')}</span>;
};

export const PrizeSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.25 });
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="rewards"
      ref={sectionRef}
      className="scroll-mt-20 horizon-divider relative py-16 sm:py-20 lg:py-24 bg-[#10151B] overflow-hidden"
    >
      {/* Gotham Urban Canyon Night Backdrop & Spotlight */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        <img
          src={eventConfig.hero.canyonImage}
          alt=""
          loading="lazy"
          className="w-full h-full object-cover object-center opacity-45 brightness-110 grayscale-[60%] contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#10151B]/90 via-[#10151B]/50 to-[#10151B]/90" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[480px] bg-[radial-gradient(ellipse_at_center,rgba(245,197,24,0.22),transparent_68%)]" />
        <div className="absolute inset-0 bg-tactical-grid opacity-35" />
        <BatSignalProjection
          variant="watermark"
          size={340}
          className="hidden md:flex absolute top-10 left-10"
        />
        <NocturnalBatSilhouettes density="subtle" />
      </div>

      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
        <SectionHeader
          label="04 / THE REWARD SYSTEM"
          heading={'ONLY THE BEST\nMAKE THE CUT.'}
          description="Precision execution, real problem-solving, and decisive iteration under pressure earn top-tier recognition."
          align="center"
          className="mb-16"
        />

        {/* Podium-Style Cinematic Prize Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 items-end w-full">
          {/* FIRST PLACE — Visually Dominant */}
          <motion.article
            initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 relative bg-[#141A22] border border-[#F5C518]/65 p-8 sm:p-10 shadow-[0_24px_64px_rgba(0,0,0,0.65)] overflow-hidden"
          >
            {/* Subtle restrained metallic sheen */}
            <div
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#D8A900] via-[#F5C518] to-[#D8A900]"
              aria-hidden="true"
            />
            <div
              className="absolute -right-12 -top-12 w-56 h-56 bg-[radial-gradient(circle,rgba(245,197,24,0.16),transparent_65%)] pointer-events-none"
              aria-hidden="true"
            />

            {/* Subtle static micro-particles */}
            <div
              className="absolute top-8 right-10 w-1.5 h-1.5 bg-[#F5C518]/60 rounded-full"
              aria-hidden="true"
            />
            <div
              className="absolute top-16 right-20 w-1 h-1 bg-[#F5C518]/40 rounded-full"
              aria-hidden="true"
            />
            <div
              className="absolute bottom-10 right-12 w-1 h-1 bg-[#F5C518]/50 rounded-full"
              aria-hidden="true"
            />

            <div className="flex items-center justify-between gap-4 mb-6">
              <span className="font-mono-tech text-xs tracking-[0.22em] text-[#F5C518] uppercase">
                {eventConfig.rewards.firstPlace.code}
              </span>
              <div className="w-10 h-10 flex items-center justify-center border border-[#F5C518]/50 bg-[#F5C518]/10">
                <Award className="w-5 h-5 text-[#F5C518]" aria-hidden="true" />
              </div>
            </div>

            <div className="font-mono-tech text-xs tracking-[0.2em] text-[#A5ADB8] uppercase">
              {eventConfig.rewards.firstPlace.rank}
            </div>

            <div className="mt-2 font-display text-6xl sm:text-7xl md:text-[5.25rem] font-bold tracking-[0.02em] leading-none text-[#F5C518]">
              <AnimatedAmount
                target={eventConfig.rewards.firstPlace.amount}
                inView={inView}
                reducedMotion={reducedMotion}
              />
            </div>

            <p className="mt-5 text-sm sm:text-base text-[#A5ADB8] max-w-md leading-relaxed">
              {eventConfig.rewards.firstPlace.subtitle}
            </p>

            <div className="mt-7 pt-5 border-t border-white/10 flex items-center justify-between font-mono-tech text-[11px] tracking-[0.18em] text-[#68727E]">
              <span>CHAMPION SQUAD ALLOCATION</span>
              <span className="text-[#F5C518]">RANK // 01</span>
            </div>
          </motion.article>

          {/* SECOND PLACE */}
          <motion.article
            initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative bg-[#141A22] border border-white/15 hover:border-[#F5C518]/45 transition-colors p-7 sm:p-8"
          >
            <div className="flex items-center justify-between gap-4 mb-5">
              <span className="font-mono-tech text-[11px] tracking-[0.22em] text-[#A5ADB8] uppercase">
                {eventConfig.rewards.secondPlace.code}
              </span>
              <div className="w-9 h-9 flex items-center justify-center border border-white/15 bg-[#10151B]">
                <Shield className="w-4 h-4 text-[#A5ADB8]" aria-hidden="true" />
              </div>
            </div>

            <div className="font-mono-tech text-xs tracking-[0.2em] text-[#A5ADB8] uppercase">
              {eventConfig.rewards.secondPlace.rank}
            </div>

            <div className="mt-2 font-display text-5xl sm:text-6xl font-bold tracking-[0.02em] leading-none text-[#F5F5F5]">
              <AnimatedAmount
                target={eventConfig.rewards.secondPlace.amount}
                inView={inView}
                reducedMotion={reducedMotion}
              />
            </div>

            <p className="mt-4 text-sm text-[#A5ADB8] leading-relaxed">
              {eventConfig.rewards.secondPlace.subtitle}
            </p>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between font-mono-tech text-[11px] tracking-[0.18em] text-[#68727E]">
              <span>RUNNER-UP ALLOCATION</span>
              <span className="text-[#A5ADB8]">RANK // 02</span>
            </div>
          </motion.article>
        </div>

        {/* Total Prize Pool Bar */}
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 16 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-8 w-full bg-[#080A0D] border border-[#F5C518]/30 px-6 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 amber-edge-glow"
        >
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 bg-[#F5C518]" aria-hidden="true" />
            <span className="font-mono-tech text-xs sm:text-sm tracking-[0.22em] text-[#A5ADB8] uppercase">
              {eventConfig.rewards.totalPool.label}
            </span>
          </div>
          <div className="font-display text-3xl sm:text-4xl font-bold tracking-[0.04em] text-[#F5F5F5]">
            <AnimatedAmount
              target={eventConfig.rewards.totalPool.amount}
              inView={inView}
              reducedMotion={reducedMotion}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
