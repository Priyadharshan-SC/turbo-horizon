import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { BrandInsignia } from './BrandInsignia';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const trackedSections: { id: string; navHref: string }[] = [
  { id: 'hero', navHref: '' },
  { id: 'overview', navHref: '#overview' },
  { id: 'missions', navHref: '#missions' },
  { id: 'timeline', navHref: '#timeline' },
  { id: 'rewards', navHref: '#rewards' },
  { id: 'registration', navHref: '#rewards' },
  { id: 'equipment', navHref: '#venue' },
  { id: 'venue', navHref: '#venue' },
  { id: 'faq', navHref: '#venue' },
];

interface NavbarProps {
  onOpenRegistration: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenRegistration }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('');
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Active-section highlighting via IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const match = trackedSections.find(
            (s) => s.id === visible[0].target.id
          );
          if (match) {
            setActiveHref(match.navHref);
          }
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    trackedSections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      document.body.style.overflow = '';
      setMobileOpen(false);
      const target = document.querySelector(href);
      if (target) {
        window.requestAnimationFrame(() => {
          target.scrollIntoView({
            behavior: reducedMotion ? 'auto' : 'smooth',
            block: 'start',
          });
        });
      }
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#080A0D]/90 backdrop-blur-md border-b border-white/10 shadow-[0_8px_36px_rgba(0,0,0,0.65)]'
          : 'bg-gradient-to-b from-[#080A0D]/80 via-[#080A0D]/35 to-transparent border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="w-full px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-24 h-18 sm:h-20 flex items-center justify-between gap-4"
      >
        {/* Left: Insignia + Brand */}
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, '#hero')}
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518] rounded-sm pr-2"
        >
          <BrandInsignia
            size={36}
            className="transition-transform duration-300 group-hover:scale-105 shrink-0"
          />
          <div className="flex flex-col">
            <span className="font-display text-lg sm:text-xl font-bold tracking-[0.1em] text-[#F5F5F5] leading-none">
              {eventConfig.brandName}
            </span>
            <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#F5C518]/90 mt-1">
              {eventConfig.protocolName}
            </span>
          </div>
        </a>

        {/* Center: Navigation Links with Active Highlight */}
        <ul className="hidden lg:flex items-center gap-8 xl:gap-10">
          {eventConfig.navbarLinks.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-2 font-mono-tech text-xs tracking-[0.18em] transition-colors group focus:outline-none focus-visible:text-[#F5C518] ${
                    isActive
                      ? 'text-[#F5C518]'
                      : 'text-[#B4BCC8] hover:text-[#F5F5F5]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] bg-[#F5C518] transition-all duration-300 ${
                      isActive
                        ? 'w-full shadow-[0_0_10px_rgba(245,197,24,0.8)]'
                        : 'w-0 group-hover:w-full group-focus-visible:w-full'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right: Mission Status Pill + CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 xl:gap-4">
          <div
            className="hidden xl:inline-flex items-center gap-2 px-3 py-1.5 border border-white/10 bg-[#10151B]/80 backdrop-blur-sm"
            aria-label="Mission telemetry status: Active"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              {!reducedMotion && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#55C58B] opacity-75" />
              )}
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#55C58B]" />
            </span>
            <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#A5ADB8]">
              OPS // ACTIVE
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenRegistration}
            className="hidden sm:inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 bg-[#F5C518] hover:bg-[#D8A900] text-[#080A0D] font-mono-tech text-xs font-bold tracking-[0.14em] uppercase transition-all btn-sweep shadow-[0_0_20px_rgba(245,197,24,0.22)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080A0D]"
          >
            <span>REGISTER NOW</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-white/15 bg-[#10151B]/90 text-[#F5F5F5] hover:border-[#F5C518]/60 hover:text-[#F5C518] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={reducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="lg:hidden border-t border-white/10 bg-[#080A0D]/95 backdrop-blur-xl overflow-hidden"
          >
            <div className="px-5 py-6 space-y-5">
              <div className="flex items-center justify-between font-mono-tech text-[11px] tracking-[0.22em] text-[#68727E] uppercase">
                <span>TACTICAL SECTOR NAVIGATION</span>
                <span className="text-[#55C58B]">OPS // ACTIVE</span>
              </div>

              <ul className="space-y-1">
                {eventConfig.navbarLinks.map((item, idx) => {
                  const isActive = activeHref === item.href;
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={(e) => handleLinkClick(e, item.href)}
                        className={`flex items-center justify-between py-3 border-b border-white/[0.08] font-display text-xl tracking-[0.08em] transition-colors ${
                          isActive
                            ? 'text-[#F5C518]'
                            : 'text-[#F5F5F5] hover:text-[#F5C518]'
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="font-mono-tech text-xs text-[#68727E]">
                          0{idx + 1}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    document.body.style.overflow = '';
                    setMobileOpen(false);
                    onOpenRegistration();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#F5C518] hover:bg-[#D8A900] text-[#080A0D] font-mono-tech text-xs font-bold tracking-[0.16em] uppercase transition-colors cursor-pointer"
                >
                  <span>REGISTER NOW</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
