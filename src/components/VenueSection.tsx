import React from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  Calendar,
  Clock,
  Compass,
  ExternalLink,
  MapPin,
  Navigation,
} from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { SectionHeader } from './SectionHeader';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export const VenueSection: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();

  const venueDetails = [
    {
      label: 'EVENT',
      value: 'Turbo Horizon 1.0',
      icon: Navigation,
    },
    {
      label: 'HOST',
      value: eventConfig.hostInstitution,
      icon: Building2,
    },
    {
      label: 'DATE',
      value: `${eventConfig.eventDateLabel} (${eventConfig.eventDateNote})`,
      icon: Calendar,
    },
    {
      label: 'DURATION',
      value: `${eventConfig.durationHours} hours`,
      icon: Clock,
    },
    {
      label: 'VENUE',
      value: eventConfig.venue.name,
      icon: MapPin,
    },
  ];

  return (
    <section
      id="venue"
      className="scroll-mt-20 horizon-divider relative py-16 sm:py-20 lg:py-24 bg-[#080A0D] overflow-hidden"
    >
      <div className="absolute inset-0 bg-tactical-grid opacity-25 pointer-events-none" />

      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
        <SectionHeader
          label="07 / COORDINATES"
          heading={'THE OPERATION\nBEGINS HERE.'}
          description="Deployed at KPR Institute of Engineering and Technology along the Avinashi–Coimbatore corridor."
          className="mb-14"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 6 Columns: Tactical Radar & Campus Sector Visual */}
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 relative min-h-[340px] sm:min-h-[420px] bg-[#10151B] border border-white/[0.12] overflow-hidden flex flex-col justify-between p-6"
          >
            {/* Architectural Tactical Topographic & Radar SVG */}
            <svg
              viewBox="0 0 600 440"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-85"
            >
              <defs>
                <radialGradient id="venueBeacon" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#F5C518" stopOpacity="0.45" />
                  <stop offset="55%" stopColor="#F5C518" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#080A0D" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Grid & Sector Axes */}
              <g stroke="rgba(255,255,255,0.05)" strokeWidth="1">
                {[80, 160, 240, 320, 400, 480, 560].map((x) => (
                  <line key={`x-${x}`} x1={x} y1="0" x2={x} y2="440" />
                ))}
                {[70, 140, 210, 280, 350, 420].map((y) => (
                  <line key={`y-${y}`} x1="0" y1={y} x2="600" y2={y} />
                ))}
              </g>

              {/* NH-544 Avinashi - Coimbatore Corridor Vector */}
              <path
                d="M-20 320 C 140 295, 250 230, 340 205 C 430 180, 520 140, 620 95"
                fill="none"
                stroke="rgba(52, 120, 168, 0.45)"
                strokeWidth="3"
                strokeDasharray="10 6"
              />
              <path
                d="M190 440 L 295 218 L 410 40"
                fill="none"
                stroke="rgba(255,255,255,0.09)"
                strokeWidth="1.5"
              />

              {/* Architectural Campus Footprint Blocks */}
              <g fill="rgba(20, 26, 34, 0.9)" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2">
                <rect x="248" y="168" width="94" height="58" />
                <rect x="270" y="140" width="52" height="28" />
                <rect x="215" y="185" width="26" height="42" />
                <rect x="352" y="182" width="32" height="46" />
              </g>

              {/* Radar Range Rings Centered on KPRIET */}
              <circle cx="295" cy="198" r="175" fill="url(#venueBeacon)" />
              <circle
                cx="295"
                cy="198"
                r="155"
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeDasharray="4 6"
              />
              <circle
                cx="295"
                cy="198"
                r="105"
                fill="none"
                stroke="rgba(245,197,24,0.22)"
                strokeWidth="1"
              />
              <circle
                cx="295"
                cy="198"
                r="56"
                fill="none"
                stroke="rgba(245,197,24,0.45)"
                strokeWidth="1.2"
              />

              {/* Crosshair Lines */}
              <line x1="295" y1="30" x2="295" y2="365" stroke="rgba(245,197,24,0.18)" strokeWidth="1" />
              <line x1="120" y1="198" x2="470" y2="198" stroke="rgba(245,197,24,0.18)" strokeWidth="1" />

              {/* Target Beacon Marker */}
              <circle cx="295" cy="198" r="8" fill="#080A0D" stroke="#F5C518" strokeWidth="2.5" />
              <circle cx="295" cy="198" r="3" fill="#F5C518" />
            </svg>

            {/* Top HUD Overlay Bar */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#080A0D]/90 border border-[#F5C518]/45 font-mono-tech text-[11px] tracking-[0.2em] text-[#F5C518]">
                <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                {eventConfig.venue.coordinates}
              </span>
              <span className="px-2.5 py-1 bg-[#080A0D]/85 border border-white/[0.12] font-mono-tech text-[10px] tracking-[0.18em] text-[#A5ADB8]">
                {eventConfig.venue.sectorCode}
              </span>
            </div>

            {/* Center Animated Ping */}
            <div
              className="relative z-10 my-auto flex flex-col items-center justify-center pointer-events-none"
              aria-hidden="true"
            >
              <div className="relative flex items-center justify-center">
                {!reducedMotion && (
                  <span className="absolute w-14 h-14 rounded-full border border-[#F5C518]/50 animate-ping" />
                )}
                <div className="px-3 py-1 bg-[#080A0D]/90 border border-[#F5C518] font-mono-tech text-[10px] tracking-[0.2em] text-[#F5C518] mt-16">
                  TARGET // KPRIET CAMPUS
                </div>
              </div>
            </div>

            {/* Bottom Address Readout */}
            <div className="relative z-10 bg-[#080A0D]/90 backdrop-blur-sm border border-white/[0.12] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#F5C518] shrink-0 mt-1" aria-hidden="true" />
                <address className="not-italic text-xs sm:text-sm text-[#A5ADB8] leading-relaxed">
                  <strong className="block text-[#F5F5F5] font-semibold">
                    {eventConfig.venue.name}
                  </strong>
                  {eventConfig.venue.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
            </div>
          </motion.div>

          {/* Right 6 Columns: Verified Event Specification & Google Maps CTA */}
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-6 bg-[#141A22] border border-white/10 p-6 sm:p-8 flex flex-col justify-between tactical-corners"
          >
            <div>
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
                <span className="font-mono-tech text-xs tracking-[0.2em] text-[#F5C518] uppercase">
                  MISSION LOGISTICS DOSSIER
                </span>
                <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#68727E]">
                  VERIFIED ADDRESS
                </span>
              </div>

              <dl className="divide-y divide-white/[0.08]">
                {venueDetails.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <dt className="inline-flex items-center gap-2.5 font-mono-tech text-xs tracking-[0.2em] text-[#68727E] uppercase">
                        <Icon className="w-3.5 h-3.5 text-[#F5C518]" aria-hidden="true" />
                        <span>{item.label}</span>
                      </dt>
                      <dd className="text-sm sm:text-base font-medium text-[#F5F5F5] sm:text-right">
                        {item.value}
                      </dd>
                    </div>
                  );
                })}

                <div className="py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                  <dt className="inline-flex items-center gap-2.5 font-mono-tech text-xs tracking-[0.2em] text-[#68727E] uppercase shrink-0">
                    <MapPin className="w-3.5 h-3.5 text-[#F5C518]" aria-hidden="true" />
                    <span>ADDRESS</span>
                  </dt>
                  <dd className="text-sm text-[#A5ADB8] sm:text-right leading-relaxed max-w-sm">
                    {eventConfig.venue.addressLines.join(' ')}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[#68727E]">
                SCHEDULE TIMINGS RELEASED BY ORGANIZERS
              </span>

              <a
                href={eventConfig.venue.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#F5C518] hover:bg-[#D8A900] text-[#080A0D] font-mono-tech text-xs font-bold tracking-[0.16em] uppercase transition-colors btn-sweep shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5]"
              >
                <span>OPEN IN GOOGLE MAPS</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
