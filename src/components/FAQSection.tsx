import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Database } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { SectionHeader } from './SectionHeader';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export const FAQSection: React.FC = () => {
  const [openIds, setOpenIds] = useState<string[]>(
    eventConfig.faqs[0] ? [eventConfig.faqs[0].id] : []
  );
  const reducedMotion = usePrefersReducedMotion();

  const toggleFaq = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allExpanded = openIds.length === eventConfig.faqs.length;

  const toggleAll = () => {
    if (allExpanded) {
      setOpenIds([]);
    } else {
      setOpenIds(eventConfig.faqs.map((f) => f.id));
    }
  };

  return (
    <section
      id="faq"
      className="scroll-mt-20 horizon-divider relative py-16 sm:py-20 lg:py-24 bg-[#10151B] overflow-hidden"
    >
      <div className="absolute inset-0 bg-tactical-grid opacity-45 pointer-events-none" />

      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start">
          {/* Left 4 Columns: Header & Tactical Index Panel */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <SectionHeader
              label="08 / INTELLIGENCE DATABASE"
              heading={'QUESTIONS?\nWE HAVE ANSWERS.'}
              description="Verified mission protocols covering team rules, pre-event builds, evaluation rounds, and campus logistics."
            />

            <div className="bg-[#141A22] border border-white/10 p-5 tactical-corners amber-edge-glow space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.2em] text-[#F5C518] uppercase">
                  <Database className="w-4 h-4" aria-hidden="true" />
                  <span>DATABASE RECORDS</span>
                </div>
                <span className="font-mono-tech text-xs text-[#F5F5F5]">
                  {openIds.length} / {eventConfig.faqs.length} OPEN
                </span>
              </div>

              <button
                type="button"
                onClick={toggleAll}
                className="w-full py-2.5 px-4 bg-[#10151B] hover:bg-[#F5C518] border border-white/15 hover:border-[#F5C518] text-[#D0D6DF] hover:text-[#080A0D] font-mono-tech text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]"
              >
                {allExpanded ? 'COLLAPSE ALL ENTRIES' : 'EXPAND ALL ENTRIES'}
              </button>
            </div>
          </div>

          {/* Right 8 Columns: Accordion Items */}
          <div
            className="lg:col-span-8 space-y-3"
            role="region"
            aria-label="Frequently Asked Questions"
          >
            {eventConfig.faqs.map((faq) => {
              const isOpen = openIds.includes(faq.id);
              const panelId = `faq-panel-${faq.id}`;
              const buttonId = `faq-button-${faq.id}`;

              return (
                <div
                  key={faq.id}
                  className={`border transition-all duration-300 ${
                    isOpen
                      ? 'bg-[#141A22] border-[#F5C518]/65 shadow-[0_0_24px_rgba(245,197,24,0.08)]'
                      : 'bg-[#141A22]/80 border-white/10 hover:border-white/25'
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleFaq(faq.id)}
                      className="w-full px-5 sm:px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F5C518]"
                    >
                      <div className="flex items-center gap-4">
                        <span
                          className={`font-mono-tech text-xs tracking-[0.18em] shrink-0 ${
                            isOpen ? 'text-[#F5C518]' : 'text-[#68727E]'
                          }`}
                        >
                          {faq.code}
                        </span>
                        <span className="text-base sm:text-lg font-medium text-[#F5F5F5]">
                          {faq.question}
                        </span>
                      </div>

                      <ChevronDown
                        className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-[#F5C518]' : 'text-[#A5ADB8]'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={
                          reducedMotion
                            ? { opacity: 1 }
                            : { opacity: 0, height: 0 }
                        }
                        animate={
                          reducedMotion
                            ? { opacity: 1 }
                            : { opacity: 1, height: 'auto' }
                        }
                        exit={
                          reducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, height: 0 }
                        }
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-5 pt-2 pl-14 sm:pl-16 border-t border-white/[0.08] text-sm sm:text-base text-[#B4BCC8] leading-relaxed">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
