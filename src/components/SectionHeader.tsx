import React from 'react';
import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface SectionHeaderProps {
  label: string;
  heading: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  label,
  heading,
  description,
  align = 'left',
  className = '',
}) => {
  const reducedMotion = usePrefersReducedMotion();
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`${isCentered ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'} ${className}`}
    >
      <div
        className={`inline-flex items-center gap-3 mb-4 ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        <span className="h-[1px] w-7 bg-[#F5C518]" aria-hidden="true" />
        <span className="font-mono-tech text-xs sm:text-[13px] tracking-[0.24em] text-[#F5C518] uppercase">
          {label}
        </span>
        {isCentered && (
          <span className="h-[1px] w-7 bg-[#F5C518]" aria-hidden="true" />
        )}
      </div>

      <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-[0.04em] uppercase text-[#F5F5F5] leading-[0.98] whitespace-pre-line">
        {heading}
      </h2>

      {description && (
        <p
          className={`mt-5 text-base sm:text-lg text-[#A5ADB8] leading-relaxed ${
            isCentered ? 'mx-auto max-w-2xl' : 'max-w-2xl'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
};
