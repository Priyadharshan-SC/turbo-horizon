import React from 'react';
import { ExternalLink } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { BrandInsignia } from './BrandInsignia';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export const Footer: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    }
  };

  return (
    <footer className="bg-[#080A0D] border-t border-white/10 pt-14 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Left: Brand & Host Institution */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <BrandInsignia size={34} />
              <div>
                <div className="font-display text-xl font-bold tracking-[0.08em] text-[#F5F5F5]">
                  {eventConfig.brandName}
                </div>
                <div className="font-mono-tech text-[10px] tracking-[0.2em] text-[#F5C518]">
                  {eventConfig.protocolName}
                </div>
              </div>
            </div>

            <div className="text-sm text-[#A5ADB8] leading-relaxed max-w-md">
              <p className="text-[#F5F5F5] font-medium">
                {eventConfig.hostInstitution}.
              </p>
              <p className="mt-1">
                {eventConfig.venue.addressLines.join(' ')}
              </p>
            </div>
          </div>

          {/* Right: Navigation Links & Conditional Social Links */}
          <div className="md:col-span-6 flex flex-col sm:flex-row md:justify-end gap-10">
            <div>
              <h3 className="font-mono-tech text-[11px] tracking-[0.22em] text-[#68727E] uppercase mb-4">
                NAVIGATION
              </h3>
              <ul className="grid grid-cols-2 gap-x-8 gap-y-2.5">
                {eventConfig.footerLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="text-sm text-[#A5ADB8] hover:text-[#F5C518] transition-colors focus:outline-none focus-visible:text-[#F5C518]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social media links are rendered ONLY if actual organizer URLs are configured */}
            {eventConfig.socialLinks.length > 0 && (
              <div>
                <h3 className="font-mono-tech text-[11px] tracking-[0.22em] text-[#68727E] uppercase mb-4">
                  CHANNELS
                </h3>
                <ul className="space-y-2.5">
                  {eventConfig.socialLinks.map((social) => (
                    <li key={social.url}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-[#A5ADB8] hover:text-[#F5C518] transition-colors"
                      >
                        <span>{social.label}</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Copyright & Telemetry */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-tech text-[11px] tracking-[0.18em] text-[#68727E]">
          <p className="text-center sm:text-left">
            © {eventConfig.eventYear} {eventConfig.brandName} | ALL RIGHTS RESERVED
          </p>
          <p className="text-[#A5ADB8]/75">
            {eventConfig.venue.coordinates}
          </p>
        </div>
      </div>
    </footer>
  );
};
