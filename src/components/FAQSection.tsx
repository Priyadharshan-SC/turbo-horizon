import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { SectionHeader } from './SectionHeader';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(eventConfig.faqs[0]?.id ?? null);
  const reducedMotion = usePrefersReducedMotion();

  const toggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-20 relative py-20 sm:py-28 bg-[#10151B] border-t border-white/10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-tactical-grid opacity-25 pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="08 / INTELLIGENCE DATABASE"
          heading={'QUESTIONS?\nWE HAVE ANSWERS.'}
          description="Verified mission protocols covering team rules, pre-event builds, evaluation rounds, and campus logistics."
          align="center"
          className="mb-14"
        />

        <div className="space-y-3" role="region" aria-label="Frequently Asked Questions">
          {eventConfig.faqs.map((faq) => {
            const isOpen = openId === faq.id;
            const panelId = `faq-panel-${faq.id}`;
            const buttonId = `faq-button-${faq.id}`;

            return (
              <div
                key={faq.id}
                className={`border transition-colors duration-300 ${
                  isOpen
                    ? 'bg-[#141A22] border-[#F5C518]/55'
                    : 'bg-[#141A22]/75 border-white/10 hover:border-white/25'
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
                      <div className="px-5 sm:px-6 pb-5 pt-1 pl-14 sm:pl-16 border-t border-white/[0.08] text-sm sm:text-base text-[#A5ADB8] leading-relaxed">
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
    </section>
  );
};
