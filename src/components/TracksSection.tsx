import React from 'react';
import { eventConfig } from '../config/eventConfig';
import { SectionHeader } from './SectionHeader';
import { TrackCard } from './TrackCard';

export const TracksSection: React.FC = () => {
  return (
    <section
      id="missions"
      className="scroll-mt-20 relative py-20 sm:py-28 bg-[#10151B] border-t border-white/10 overflow-hidden"
    >
      {/* Subtle Ambient Accent Spotlight */}
      <div
        className="absolute -top-40 right-0 w-[520px] h-[520px] rounded-full bg-[#F5C518]/[0.04] blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <SectionHeader
            label="02 / TECHNOLOGY DIVISIONS"
            heading={'CHOOSE YOUR\nWEAPON OF INNOVATION.'}
            description="Six technological divisions. Endless possibilities. One mission."
          />

          <div className="hidden lg:flex flex-col items-end font-mono-tech text-xs tracking-[0.18em] text-[#68727E] pb-1">
            <span className="text-[#F5C518]">ACTIVE SECTORS // 06</span>
            <span className="mt-1">PROBLEM STATEMENTS ALIGNED TO TRACKS</span>
          </div>
        </div>

        {/* 3-Column Desktop / 2-Column Tablet / 1-Column Mobile Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {eventConfig.tracks.map((track, idx) => (
            <TrackCard key={track.id} track={track} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
