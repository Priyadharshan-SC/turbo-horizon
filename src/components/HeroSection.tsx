import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, Crosshair, Radio, ShieldCheck } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { MissionCountdown } from './MissionCountdown';
import {
  BatSignalProjection,
  BatmanSentinel,
  GothamRooftopParapet,
  NocturnalBatSilhouettes,
} from './GothamVisuals';

interface RainParticle {
  x: number;
  y: number;
  length: number;
  speed: number;
  opacity: number;
  near: boolean;
}

interface DustParticle {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  opacity: number;
}

interface HeroSectionProps {
  onOpenRegistration: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenRegistration,
}) => {
  const containerRef = useRef<HTMLElement | null>(null);
  const skylineLayerRef = useRef<HTMLDivElement | null>(null);
  const fogLayerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Layered depth parallax across skyline, mid-fog, and foreground HUD
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const fogY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);

  // Zero-re-render smooth GPU parallax on desktop cursor movement
  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let frameId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * -18;
      targetY = (e.clientY / window.innerHeight - 0.5) * -12;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      if (skylineLayerRef.current) {
        skylineLayerRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) scale(1.06)`;
      }
      if (fogLayerRef.current) {
        fogLayerRef.current.style.transform = `translate3d(${currentX * 1.45}px, ${currentY * 1.2}px, 0)`;
      }

      frameId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    frameId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [reducedMotion]);

  // Dual-depth nocturnal rain & golden dust motes on Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;

    const setupSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setupSize();

    const rainCount = width < 768 ? 50 : 96;
    const dustCount = width < 768 ? 18 : 34;

    const rain: RainParticle[] = Array.from({ length: rainCount }, (_, i) => {
      const near = i % 3 === 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        length: near ? 20 + Math.random() * 24 : 11 + Math.random() * 14,
        speed: near ? 8 + Math.random() * 5 : 4.5 + Math.random() * 3.5,
        opacity: near ? 0.14 + Math.random() * 0.14 : 0.06 + Math.random() * 0.08,
        near,
      };
    });

    const dust: DustParticle[] = Array.from({ length: dustCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 0.9 + Math.random() * 1.5,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -0.14 - Math.random() * 0.28,
      opacity: 0.16 + Math.random() * 0.28,
    }));

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const drop of rain) {
        ctx.strokeStyle = `rgba(220, 232, 245, ${drop.opacity})`;
        ctx.lineWidth = drop.near ? 1.1 : 0.7;
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x - (drop.near ? 3.2 : 1.8), drop.y + drop.length);
        ctx.stroke();
      }
      for (const speck of dust) {
        ctx.fillStyle = `rgba(245, 197, 24, ${speck.opacity})`;
        ctx.beginPath();
        ctx.arc(speck.x, speck.y, speck.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    if (reducedMotion) {
      drawStatic();
      window.addEventListener('resize', setupSize);
      return () => window.removeEventListener('resize', setupSize);
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const drop of rain) {
        ctx.strokeStyle = `rgba(220, 232, 245, ${drop.opacity})`;
        ctx.lineWidth = drop.near ? 1.1 : 0.7;
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x - (drop.near ? 3.2 : 1.8), drop.y + drop.length);
        ctx.stroke();

        drop.y += drop.speed;
        drop.x -= drop.near ? 1.15 : 0.65;

        if (drop.y > height + 24) {
          drop.y = -28;
          drop.x = Math.random() * (width + 80);
        }
        if (drop.x < -24) {
          drop.x = width + 12;
        }
      }

      for (const speck of dust) {
        ctx.fillStyle = `rgba(245, 197, 24, ${speck.opacity})`;
        ctx.beginPath();
        ctx.arc(speck.x, speck.y, speck.radius, 0, Math.PI * 2);
        ctx.fill();

        speck.x += speck.vx;
        speck.y += speck.vy;
        if (speck.y < -12) {
          speck.y = height + 12;
          speck.x = Math.random() * width;
        }
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);
    window.addEventListener('resize', setupSize);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', setupSize);
    };
  }, [reducedMotion]);

  const scrollToTarget = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between bg-[#080A0D] pt-22 pb-6 sm:pt-24 sm:pb-8"
    >
      {/* Background Gotham Skyline & Atmospheric Layers */}
      <motion.div
        style={reducedMotion ? undefined : { y: bgY }}
        className="absolute inset-0 pointer-events-none select-none"
        aria-hidden="true"
      >
        <div
          ref={skylineLayerRef}
          className="absolute -inset-8 will-change-transform"
          style={{ transform: 'scale(1.04)' }}
        >
          <img
            src={eventConfig.hero.backgroundImage}
            alt="Nocturnal Gotham-inspired metropolitan skyline with illuminated skyscrapers, storm clouds, and searchlight"
            className="w-full h-full object-cover object-center opacity-100 brightness-[1.32] contrast-[1.12] saturate-[1.06]"
            fetchPriority="high"
          />
        </div>

        {/* Selective directional readability gradient — keeps skyline brightly visible */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#080A0D]/80 via-[#080A0D]/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080A0D] via-transparent to-[#080A0D]/55" />

        {/* Layered atmospheric skyline fog */}
        <motion.div
          style={reducedMotion ? undefined : { y: fogY }}
          className="absolute inset-0"
        >
          <div
            ref={fogLayerRef}
            className="absolute inset-x-0 bottom-0 h-3/4 bg-[radial-gradient(ellipse_at_72%_78%,rgba(245,197,24,0.14),transparent_60%)] animate-fog-drift"
          />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#080A0D] via-[#080A0D]/35 to-transparent" />
        </motion.div>

        {/* Sweeping animated searchlight beams across the skyline */}
        <div
          className="hidden sm:block absolute -top-36 right-[10%] w-[44vw] max-w-[620px] h-[145vh] origin-bottom animate-spotlight-sweep"
          style={{
            background:
              'conic-gradient(from 171deg at 50% 98%, transparent 0deg, rgba(255, 245, 198, 0.22) 7deg, rgba(245, 197, 24, 0.12) 16deg, transparent 26deg)',
            filter: 'blur(9px)',
            mixBlendMode: 'screen',
          }}
        />
        <div
          className="hidden md:block absolute -top-28 right-[30%] w-[36vw] max-w-[480px] h-[135vh] origin-bottom animate-spotlight-secondary"
          style={{
            background:
              'conic-gradient(from 174deg at 50% 98%, transparent 0deg, rgba(255, 248, 220, 0.14) 6deg, rgba(245, 197, 24, 0.06) 15deg, transparent 22deg)',
            filter: 'blur(14px)',
            mixBlendMode: 'screen',
          }}
        />

        {/* Bat-Signal Projection onto Storm Clouds */}
        <BatSignalProjection
          variant="hero"
          size={245}
          className="hidden sm:flex absolute top-[10%] right-[14%] lg:right-[18%] opacity-95"
        />

        {/* Subtle Drifting Nocturnal Bat Silhouettes */}
        <NocturnalBatSilhouettes density="hero" />

        {/* Dual-depth rain & golden dust motes */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full opacity-95"
        />

        {/* Subtle tactical HUD grid */}
        <div className="absolute inset-0 bg-tactical-grid opacity-30" />

        {/* Batman Sentinel Watching Over Gotham Skyline Canyon */}
        <BatmanSentinel
          className="hidden xl:block absolute bottom-0 left-[44%] w-[240px] h-[296px] opacity-85"
        />

        {/* Foreground Gotham Rooftop Parapet Silhouette */}
        <GothamRooftopParapet className="opacity-95" />
      </motion.div>

      {/* Top HUD Telemetry Coordinate Rail (Edge-to-Edge) */}
      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-white/15 font-mono-tech text-[10px] sm:text-[11px] tracking-[0.2em] text-[#A5ADB8]">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 text-[#F5C518]">
              <Radio
                className={`w-3.5 h-3.5 ${reducedMotion ? '' : 'animate-pulse'}`}
                aria-hidden="true"
              />
              <span>GOTHAM GRID // LIVE</span>
            </span>
            <span className="hidden sm:inline text-white/25">|</span>
            <span className="hidden sm:inline text-[#F5F5F5]/85">
              {eventConfig.protocolName} — {eventConfig.tagline}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden md:inline font-mono-tech text-[10px] text-[#3478A8]">
              ALT 411M // VISIBILITY MODERATE
            </span>
            <span className="inline-flex items-center gap-2 text-[#F5F5F5]">
              <Crosshair className="w-3.5 h-3.5 text-[#F5C518]" aria-hidden="true" />
              <span>{eventConfig.venue.coordinates}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Edge-to-Edge Hero Content Grid */}
      <motion.div
        style={reducedMotion ? undefined : { y: contentY }}
        className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-24 my-auto py-5 sm:py-6"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          {/* Left 8 Columns: Core Typographic Statement */}
          <div className="lg:col-span-8">
            <motion.div
              initial={reducedMotion ? undefined : { opacity: 0, y: 16 }}
              animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3 px-3.5 py-1.5 mb-4 border border-[#F5C518]/45 bg-[#080A0D]/75 backdrop-blur-md shadow-[0_0_24px_rgba(245,197,24,0.12)]"
            >
              <span className="w-1.5 h-1.5 bg-[#F5C518]" aria-hidden="true" />
              <span className="font-mono-tech text-[10px] sm:text-xs tracking-[0.22em] text-[#F5C518] uppercase">
                {eventConfig.hero.topLabel}
              </span>
            </motion.div>

            <motion.h1
              initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
              animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold uppercase tracking-[0.03em] leading-[0.86] text-[#F5F5F5] hero-text-shadow"
            >
              <span className="block text-[3.4rem] sm:text-[4.6rem] md:text-[5.25rem] lg:text-[5.5rem] 2xl:text-[7rem]">
                TURBO
              </span>
              <span className="block text-[3.4rem] sm:text-[4.6rem] md:text-[5.25rem] lg:text-[5.5rem] 2xl:text-[7rem]">
                HORIZON
              </span>
              <span className="inline-flex items-center gap-4 text-[2.85rem] sm:text-[3.85rem] md:text-[4.4rem] lg:text-[4.6rem] 2xl:text-[5.75rem] text-[#F5C518]">
                <span>1.0</span>
                <span
                  className="hidden sm:inline-block h-[3px] w-24 md:w-36 bg-gradient-to-r from-[#F5C518] via-[#FFF6CC]/70 to-transparent align-middle"
                  aria-hidden="true"
                />
              </span>
            </motion.h1>

            <motion.p
              initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
              animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 font-mono-tech text-xs sm:text-sm font-semibold tracking-[0.22em] text-[#F5C518] uppercase hero-text-shadow"
            >
              {eventConfig.hero.quote}
            </motion.p>

            <motion.div
              initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
              animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3.5 max-w-2xl border-l-2 border-[#F5C518] pl-4 bg-[#080A0D]/45 py-2 pr-4 backdrop-blur-[2px]"
            >
              <p className="font-mono-tech text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#F5F5F5]">
                {eventConfig.hero.subHeading}
              </p>
              <p className="mt-1 text-sm sm:text-base text-[#D0D6DF] leading-relaxed">
                {eventConfig.hero.description}
              </p>
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
              animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={onOpenRegistration}
                className="inline-flex items-center justify-center gap-3 px-7 py-3.5 sm:py-4 bg-[#F5C518] hover:bg-[#FFE047] text-[#080A0D] font-mono-tech text-xs sm:text-sm font-bold tracking-[0.16em] uppercase transition-all btn-sweep shadow-[0_0_32px_rgba(245,197,24,0.38)] hover:shadow-[0_0_42px_rgba(245,197,24,0.6)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080A0D]"
              >
                <span>{eventConfig.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollToTarget('#missions')}
                className="inline-flex items-center justify-center gap-3 px-7 py-3.5 sm:py-4 border border-white/25 hover:border-[#F5C518] bg-[#080A0D]/70 hover:bg-[#141A22] text-[#F5F5F5] hover:text-[#F5C518] font-mono-tech text-xs sm:text-sm font-medium tracking-[0.16em] uppercase transition-all backdrop-blur-md cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]"
              >
                <span>{eventConfig.hero.secondaryCta}</span>
              </button>
            </motion.div>

            {/* Key Mission Telemetry Row */}
            <motion.div
              initial={reducedMotion ? undefined : { opacity: 0 }}
              animate={reducedMotion ? undefined : { opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.38 }}
              className="mt-6 pt-5 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-3"
            >
              {eventConfig.hero.stats.map((stat, idx) => (
                <div
                  key={stat}
                  className="bg-[#080A0D]/75 border border-white/15 hover:border-[#F5C518]/50 transition-colors px-3.5 py-2.5 backdrop-blur-md"
                >
                  <span className="block font-mono-tech text-[10px] tracking-[0.2em] text-[#F5C518]/80">
                    METRIC 0{idx + 1}
                  </span>
                  <span className="mt-1 block font-mono-tech text-xs sm:text-[13px] font-semibold tracking-[0.08em] text-[#F5F5F5]">
                    {stat}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right 4 Columns: Technical Status Panel + Live 6-Hour Countdown */}
          <motion.aside
            initial={reducedMotion ? undefined : { opacity: 0, x: 20 }}
            animate={reducedMotion ? undefined : { opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Mission Status Telemetry and Countdown"
            className="lg:col-span-4 space-y-4"
          >
            <div className="tactical-corners amber-edge-glow bg-[#0B0E13]/85 backdrop-blur-md border border-white/15 p-5 sm:p-6">
              <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#F5C518]" aria-hidden="true" />
                  <span className="font-mono-tech text-[11px] tracking-[0.2em] text-[#F5C518] uppercase">
                    TACTICAL DOSSIER
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] tracking-[0.16em] text-[#55C58B]">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    {!reducedMotion && (
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#55C58B] opacity-75" />
                    )}
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#55C58B]" />
                  </span>
                  ONLINE
                </span>
              </div>

              <dl className="space-y-3">
                {eventConfig.hero.statusPanel.map((row) => (
                  <div
                    key={row.label}
                    className="border-b border-white/[0.08] pb-2.5 last:border-none last:pb-0"
                  >
                    <dt className="font-mono-tech text-[10px] tracking-[0.2em] text-[#848E9B] uppercase">
                      {row.label}
                    </dt>
                    <dd className="mt-1 font-mono-tech text-xs sm:text-[13px] tracking-[0.06em] text-[#F5F5F5]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.18em] text-[#68727E]">
                <span>SECTOR // {eventConfig.hostShort}</span>
                <span className="text-[#3478A8]">AUTH: STUDENT OPS</span>
              </div>
            </div>

            {/* Configurable Live 6-Hour Countdown Component */}
            <MissionCountdown />
          </motion.aside>
        </div>
      </motion.div>

      {/* Bottom Scroll Indicator */}
      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 flex justify-center pt-2">
        <button
          type="button"
          onClick={() => scrollToTarget('#overview')}
          className="group inline-flex flex-col items-center gap-2 text-[#D0D6DF] hover:text-[#F5C518] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518] px-3 py-1"
        >
          <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.28em] uppercase hero-text-shadow">
            {eventConfig.hero.scrollPrompt}
          </span>
          <span className="flex items-center justify-center w-6 h-6 border border-white/25 bg-[#080A0D]/60 group-hover:border-[#F5C518] transition-colors">
            <ArrowDown
              className={`w-3.5 h-3.5 ${reducedMotion ? '' : 'animate-bounce'}`}
              aria-hidden="true"
            />
          </span>
        </button>
      </div>
    </section>
  );
};
