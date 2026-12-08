import React, { useMemo, useState } from 'react';
import { eventConfig, type TrackItem } from '../config/eventConfig';
import { SectionHeader } from './SectionHeader';
import { TrackCard } from './TrackCard';

type DomainFilter = 'ALL' | TrackItem['domain'];

const domainFilters: { value: DomainFilter; label: string }[] = [
  { value: 'ALL', label: 'ALL DIVISIONS (06)' },
  { value: 'AI & DATA', label: 'AI & DATA' },
  { value: 'HARDWARE & VISION', label: 'HARDWARE & VISION' },
  { value: 'SYSTEMS & SECURITY', label: 'SYSTEMS & SECURITY' },
];

export const TracksSection: React.FC = () => {
  const [activeDomain, setActiveDomain] = useState<DomainFilter>('ALL');
  const [selectedTrackId, setSelectedTrackId] = useState<string | null>(null);

  const visibleTracks = useMemo(() => {
    if (activeDomain === 'ALL') return eventConfig.tracks;
    return eventConfig.tracks.filter((track) => track.domain === activeDomain);
  }, [activeDomain]);

  const handleSelectTrack = (id: string) => {
    setSelectedTrackId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="missions"
      className="scroll-mt-20 horizon-divider relative py-16 sm:py-22 lg:py-24 bg-[#10151B] overflow-hidden"
    >
      {/* Subtle Ambient Accent Spotlight */}
      <div
        className="absolute -top-40 right-0 w-[620px] h-[620px] rounded-full bg-[#F5C518]/[0.06] blur-[130px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-8 mb-10">
          <SectionHeader
            label="02 / TECHNOLOGY DIVISIONS"
            heading={'CHOOSE YOUR\nWEAPON OF INNOVATION.'}
            description="Six technological divisions. Endless possibilities. One mission."
          />

          {/* Interactive Sector Filter Bar */}
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter innovation divisions">
            {domainFilters.map((filter) => {
              const active = activeDomain === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveDomain(filter.value)}
                  className={`px-3.5 py-2 border font-mono-tech text-[10px] sm:text-[11px] tracking-[0.16em] uppercase transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518] ${
                    active
                      ? 'bg-[#F5C518] border-[#F5C518] text-[#080A0D] font-bold shadow-[0_0_18px_rgba(245,197,24,0.28)]'
                      : 'bg-[#141A22] border-white/12 text-[#A5ADB8] hover:border-[#F5C518]/55 hover:text-[#F5F5F5]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Edge-to-Edge Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-7">
          {visibleTracks.map((track, idx) => (
            <TrackCard
              key={track.id}
              track={track}
              index={idx}
              isSelected={selectedTrackId === track.id}
              onSelect={handleSelectTrack}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
