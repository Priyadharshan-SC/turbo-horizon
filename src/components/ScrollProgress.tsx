import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const reducedMotion = usePrefersReducedMotion();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 inset-x-0 h-[2.5px] z-[60] pointer-events-none bg-white/[0.04]"
    >
      <motion.div
        style={{
          scaleX: reducedMotion ? scrollYProgress : smoothProgress,
          transformOrigin: '0% 50%',
        }}
        className="h-full w-full bg-gradient-to-r from-[#D8A900] via-[#F5C518] to-[#FFF6CC] shadow-[0_0_12px_rgba(245,197,24,0.85)]"
      />
    </div>
  );
};
