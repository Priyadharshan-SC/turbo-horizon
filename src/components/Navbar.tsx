import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { BrandInsignia } from './BrandInsignia';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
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
          ? 'bg-[#080A0D]/90 backdrop-blur-md border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.55)]'
          : 'bg-gradient-to-b from-[#080A0D]/80 to-transparent border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-4"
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
            <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#A5ADB8] mt-1">
              {eventConfig.protocolName}
            </span>
          </div>
        </a>

        {/* Center: Navigation Links (Desktop) */}
        <ul className="hidden lg:flex items-center gap-8">
          {eventConfig.navbarLinks.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="relative py-2 font-mono-tech text-xs tracking-[0.18em] text-[#A5ADB8] hover:text-[#F5F5F5] transition-colors group focus:outline-none focus-visible:text-[#F5C518]"
              >
                {item.label}
                <span
                  className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#F5C518] transition-all duration-300 group-hover:w-full group-focus-visible:w-full"
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>

        {/* Right: CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#registration"
            onClick={(e) => handleLinkClick(e, '#registration')}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 bg-[#F5C518] hover:bg-[#D8A900] text-[#080A0D] font-mono-tech text-xs font-bold tracking-[0.14em] uppercase transition-colors btn-sweep focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080A0D]"
          >
            <span>REGISTER NOW</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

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
              <div className="font-mono-tech text-[11px] tracking-[0.22em] text-[#68727E] uppercase">
                TACTICAL SECTOR NAVIGATION
              </div>

              <ul className="space-y-1">
                {eventConfig.navbarLinks.map((item, idx) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      className="flex items-center justify-between py-3 border-b border-white/[0.08] font-display text-xl tracking-[0.08em] text-[#F5F5F5] hover:text-[#F5C518] transition-colors"
                    >
                      <span>{item.label}</span>
                      <span className="font-mono-tech text-xs text-[#68727E]">
                        0{idx + 1}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <a
                  href="#registration"
                  onClick={(e) => handleLinkClick(e, '#registration')}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#F5C518] hover:bg-[#D8A900] text-[#080A0D] font-mono-tech text-xs font-bold tracking-[0.16em] uppercase transition-colors"
                >
                  <span>REGISTER NOW</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
