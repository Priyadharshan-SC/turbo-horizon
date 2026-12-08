import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, Crosshair, Radio, ShieldCheck } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface RainParticle {
  x: number;
  y: number;
  length: number;
  speed: number;
  opacity: number;
}

interface DustParticle {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  opacity: number;
}

export const HeroSection: React.FC = () => {
  const containerRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [cursorSpot, setCursorSpot] = useState({ x: 50, y: 40, active: false });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);

  // Desktop mouse subtle parallax & spotlight
  useEffect(() => {
    if (reducedMotion) return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setMouseOffset({ x: nx * -10, y: ny * -8 });

      if (e.clientY <= rect.bottom) {
        setCursorSpot({
          x: (e.clientX / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
          active: true,
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [reducedMotion]);

  // Subtle nocturnal rain & dust motes on Canvas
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

    const rainCount = width < 768 ? 42 : 78;
    const dustCount = width < 768 ? 16 : 28;

    const rain: RainParticle[] = Array.from({ length: rainCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      length: 14 + Math.random() * 20,
      speed: 5.5 + Math.random() * 5,
      opacity: 0.06 + Math.random() * 0.11,
    }));

    const dust: DustParticle[] = Array.from({ length: dustCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 0.8 + Math.random() * 1.3,
      vx: (Math.random() - 0.5) * 0.2,
      vy: -0.12 - Math.random() * 0.25,
      opacity: 0.12 + Math.random() * 0.25,
    }));

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const drop of rain) {
        ctx.strokeStyle = `rgba(210, 224, 240, ${drop.opacity})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x - 2, drop.y + drop.length);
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

      // Draw gentle diagonal rain
      ctx.lineWidth = 0.85;
      for (const drop of rain) {
        ctx.strokeStyle = `rgba(200, 216, 232, ${drop.opacity})`;
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x - 2.4, drop.y + drop.length);
        ctx.stroke();

        drop.y += drop.speed;
        drop.x -= 0.7;

        if (drop.y > height + 20) {
          drop.y = -25;
          drop.x = Math.random() * (width + 60);
        }
        if (drop.x < -20) {
          drop.x = width + 10;
        }
      }

      // Draw subtle golden atmospheric motes
      for (const speck of dust) {
        ctx.fillStyle = `rgba(245, 197, 24, ${speck.opacity})`;
        ctx.beginPath();
        ctx.arc(speck.x, speck.y, speck.radius, 0, Math.PI * 2);
        ctx.fill();

        speck.x += speck.vx;
        speck.y += speck.vy;
        if (speck.y < -10) {
          speck.y = height + 10;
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
      className="relative min-h-[94vh] lg:min-h-screen w-full overflow-hidden flex flex-col justify-between bg-[#080A0D] pt-24 pb-8 sm:pt-28 sm:pb-10"
    >
      {/* Background Skyline Layer with Parallax */}
      <motion.div
        style={reducedMotion ? undefined : { y: bgY }}
        className="absolute inset-0 pointer-events-none select-none"
        aria-hidden="true"
      >
        <div
          className="absolute -inset-6 transition-transform duration-300 ease-out"
          style={
            reducedMotion
              ? undefined
              : {
                  transform: `translate3d(${mouseOffset.x}px, ${mouseOffset.y}px, 0) scale(1.04)`,
                }
          }
        >
          <img
            src={eventConfig.hero.backgroundImage}
            alt="Nocturnal Gotham-inspired metropolitan skyline under storm clouds and golden searchlight"
            className="w-full h-full object-cover object-center opacity-75"
            fetchPriority="high"
          />
        </div>

        {/* Deep atmospheric readability overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#080A0D] via-[#080A0D]/75 to-[#080A0D]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080A0D] via-[#080A0D]/20 to-[#080A0D]/80" />

        {/* Subtle drifting fog band */}
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-[radial-gradient(ellipse_at_70%_80%,rgba(245,197,24,0.08),transparent_60%)] animate-fog-drift" />

        {/* Dynamic moving golden searchlight cones */}
        <div
          className="hidden sm:block absolute -top-32 right-[12%] w-[42vw] max-w-[560px] h-[140vh] origin-bottom animate-spotlight-sweep"
          style={{
            background:
              'conic-gradient(from 172deg at 50% 98%, transparent 0deg, rgba(245, 197, 24, 0.14) 8deg, rgba(245, 197, 24, 0.04) 17deg, transparent 25deg)',
            filter: 'blur(10px)',
          }}
        />
        <div
          className="hidden md:block absolute -top-24 right-[26%] w-[34vw] max-w-[440px] h-[130vh] origin-bottom animate-spotlight-secondary"
          style={{
            background:
              'conic-gradient(from 175deg at 50% 98%, transparent 0deg, rgba(245, 197, 24, 0.08) 7deg, transparent 18deg)',
            filter: 'blur(14px)',
          }}
        />

        {/* Desktop interactive subtle spotlight */}
        {cursorSpot.active && !reducedMotion && (
          <div
            className="hidden lg:block absolute inset-0 transition-opacity duration-500"
            style={{
              background: `radial-gradient(480px circle at ${cursorSpot.x}% ${cursorSpot.y}%, rgba(245, 197, 24, 0.065), transparent 65%)`,
            }}
          />
        )}

        {/* Rain + atmospheric dust canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full opacity-90"
        />

        {/* Tactical micro-grid & scanline texture */}
        <div className="absolute inset-0 bg-tactical-grid opacity-30" />
        <div className="absolute inset-0 scanline-overlay opacity-45" />
      </motion.div>

      {/* Top HUD Telemetry Coordinate Bar */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10 font-mono-tech text-[10px] sm:text-[11px] tracking-[0.2em] text-[#68727E]">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-[#F5C518]">
              <Radio className="w-3 h-3 animate-pulse" aria-hidden="true" />
              <span>SIGNAL // ACTIVE</span>
            </span>
            <span className="hidden sm:inline text-white/20">|</span>
            <span className="hidden sm:inline text-[#A5ADB8]">
              {eventConfig.protocolName} — {eventConfig.tagline}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Crosshair className="w-3 h-3 text-[#F5C518]" aria-hidden="true" />
            <span className="text-[#A5ADB8]">{eventConfig.venue.coordinates}</span>
          </div>
        </div>
      </div>

      {/* Main Hero Grid */}
      <motion.div
        style={reducedMotion ? undefined : { y: contentY }}
        className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 my-auto py-5 sm:py-7"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          {/* Left 8 Columns: Core Typographic Statement */}
          <div className="lg:col-span-8">
            <motion.div
              initial={reducedMotion ? undefined : { opacity: 0, y: 16 }}
              animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3 px-3 py-1.5 mb-4 border border-[#F5C518]/30 bg-[#10151B]/80 backdrop-blur-sm"
            >
              <span className="w-1.5 h-1.5 bg-[#F5C518]" aria-hidden="true" />
              <span className="font-mono-tech text-[10px] sm:text-xs tracking-[0.2em] text-[#F5C518] uppercase">
                {eventConfig.hero.topLabel}
              </span>
            </motion.div>

            <motion.h1
              initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
              animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold uppercase tracking-[0.03em] leading-[0.88] text-[#F5F5F5]"
            >
              <span className="block text-[3.25rem] sm:text-[4.5rem] md:text-[5rem] lg:text-[5.25rem] 2xl:text-[6.75rem]">
                TURBO
              </span>
              <span className="block text-[3.25rem] sm:text-[4.5rem] md:text-[5rem] lg:text-[5.25rem] 2xl:text-[6.75rem]">
                HORIZON
              </span>
              <span className="inline-flex items-center gap-4 text-[2.75rem] sm:text-[3.75rem] md:text-[4.25rem] lg:text-[4.5rem] 2xl:text-[5.5rem] text-[#F5C518]">
                <span>1.0</span>
                <span
                  className="hidden sm:inline-block h-[3px] w-20 md:w-28 bg-gradient-to-r from-[#F5C518] to-transparent align-middle"
                  aria-hidden="true"
                />
              </span>
            </motion.h1>

            <motion.p
              initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
              animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 font-mono-tech text-xs sm:text-sm tracking-[0.2em] text-[#F5C518] uppercase"
            >
              {eventConfig.hero.quote}
            </motion.p>

            <motion.div
              initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
              animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3.5 max-w-xl border-l-2 border-[#F5C518]/60 pl-4"
            >
              <p className="font-mono-tech text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#F5F5F5]">
                {eventConfig.hero.subHeading}
              </p>
              <p className="mt-1 text-sm sm:text-base text-[#A5ADB8] leading-relaxed">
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
                onClick={() => scrollToTarget('#registration')}
                className="inline-flex items-center justify-center gap-3 px-6 sm:px-7 py-3.5 sm:py-4 bg-[#F5C518] hover:bg-[#D8A900] text-[#080A0D] font-mono-tech text-xs sm:text-sm font-bold tracking-[0.16em] uppercase transition-all btn-sweep shadow-[0_0_28px_rgba(245,197,24,0.25)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080A0D]"
              >
                <span>{eventConfig.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollToTarget('#missions')}
                className="inline-flex items-center justify-center gap-3 px-6 sm:px-7 py-3.5 sm:py-4 border border-white/20 hover:border-[#F5C518] bg-[#10151B]/75 hover:bg-[#141A22] text-[#F5F5F5] hover:text-[#F5C518] font-mono-tech text-xs sm:text-sm font-medium tracking-[0.16em] uppercase transition-all backdrop-blur-sm cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]"
              >
                <span>{eventConfig.hero.secondaryCta}</span>
              </button>
            </motion.div>

            {/* Key Mission Telemetry Row */}
            <motion.div
              initial={reducedMotion ? undefined : { opacity: 0 }}
              animate={reducedMotion ? undefined : { opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.38 }}
              className="mt-6 pt-5 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-3"
            >
              {eventConfig.hero.stats.map((stat, idx) => (
                <div
                  key={stat}
                  className="bg-[#10151B]/70 border border-white/10 px-3.5 py-2.5 backdrop-blur-sm"
                >
                  <span className="block font-mono-tech text-[10px] tracking-[0.2em] text-[#68727E]">
                    METRIC 0{idx + 1}
                  </span>
                  <span className="mt-1 block font-mono-tech text-xs sm:text-[13px] font-semibold tracking-[0.08em] text-[#F5F5F5]">
                    {stat}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right 4 Columns: Technical Status Panel */}
          <motion.aside
            initial={reducedMotion ? undefined : { opacity: 0, x: 20 }}
            animate={reducedMotion ? undefined : { opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Mission Status Telemetry"
            className="lg:col-span-4"
          >
            <div className="tactical-corners bg-[#10151B]/85 backdrop-blur-md border border-white/[0.12] p-5 sm:p-6 shadow-[0_18px_48px_rgba(0,0,0,0.65)]">
              <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#F5C518]" aria-hidden="true" />
                  <span className="font-mono-tech text-[11px] tracking-[0.2em] text-[#F5C518] uppercase">
                    TACTICAL DOSSIER
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] tracking-[0.16em] text-[#55C58B]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#55C58B]" aria-hidden="true" />
                  ONLINE
                </span>
              </div>

              <dl className="space-y-3.5">
                {eventConfig.hero.statusPanel.map((row) => (
                  <div
                    key={row.label}
                    className="border-b border-white/[0.06] pb-2.5 last:border-none last:pb-0"
                  >
                    <dt className="font-mono-tech text-[10px] tracking-[0.2em] text-[#68727E] uppercase">
                      {row.label}
                    </dt>
                    <dd className="mt-1 font-mono-tech text-xs sm:text-[13px] tracking-[0.06em] text-[#F5F5F5]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-4 pt-3.5 border-t border-white/10 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.18em] text-[#68727E]">
                <span>SECTOR // {eventConfig.hostShort}</span>
                <span className="text-[#3478A8]">AUTH: STUDENT OPS</span>
              </div>
            </div>
          </motion.aside>
        </div>
      </motion.div>

      {/* Bottom Scroll Indicator */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex justify-center pt-2">
        <button
          type="button"
          onClick={() => scrollToTarget('#overview')}
          className="group inline-flex flex-col items-center gap-2 text-[#A5ADB8] hover:text-[#F5C518] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518] px-3 py-1"
        >
          <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.28em] uppercase">
            {eventConfig.hero.scrollPrompt}
          </span>
          <span className="flex items-center justify-center w-6 h-6 border border-white/20 group-hover:border-[#F5C518]/60 transition-colors">
            <ArrowDown
              className={`w-3.5 h-3.5 ${
                reducedMotion ? '' : 'animate-bounce'
              }`}
              aria-hidden="true"
            />
          </span>
        </button>
      </div>
    </section>
  );
};
