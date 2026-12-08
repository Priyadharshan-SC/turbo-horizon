import React, { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/**
 * Full-viewport GPU-accelerated cursor searchlight.
 * Uses direct DOM transforms inside requestAnimationFrame to stay lag-free.
 */
export const GlobalSpotlight: React.FC = () => {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    let targetX = window.innerWidth * 0.55;
    let targetY = window.innerHeight * 0.42;
    let currentX = targetX;
    let currentY = targetY;
    let isVisible = false;
    let frameId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!isVisible) {
        isVisible = true;
        if (outerRef.current) outerRef.current.style.opacity = '1';
        if (innerRef.current) innerRef.current.style.opacity = '1';
      }
    };

    const handleMouseLeave = () => {
      isVisible = false;
      if (outerRef.current) outerRef.current.style.opacity = '0';
      if (innerRef.current) innerRef.current.style.opacity = '0';
    };

    const tick = () => {
      // Smooth spring-like interpolation without React re-renders
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;

      if (outerRef.current) {
        outerRef.current.style.transform = `translate3d(${currentX - 460}px, ${currentY - 460}px, 0)`;
      }
      if (innerRef.current) {
        innerRef.current.style.transform = `translate3d(${currentX - 200}px, ${currentY - 200}px, 0)`;
      }

      frameId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    frameId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="hidden lg:block fixed inset-0 pointer-events-none z-30 overflow-hidden"
    >
      {/* Large warm atmospheric searchlight wash */}
      <div
        ref={outerRef}
        style={{
          width: '920px',
          height: '920px',
          opacity: 0,
          willChange: 'transform, opacity',
          transition: 'opacity 320ms ease-out',
          background:
            'radial-gradient(circle, rgba(255, 250, 225, 0.16) 0%, rgba(245, 197, 24, 0.15) 18%, rgba(245, 197, 24, 0.065) 42%, rgba(245, 197, 24, 0.015) 60%, transparent 72%)',
          mixBlendMode: 'screen',
        }}
        className="absolute top-0 left-0 rounded-full"
      />

      {/* Focused yellow-white beam core */}
      <div
        ref={innerRef}
        style={{
          width: '400px',
          height: '400px',
          opacity: 0,
          willChange: 'transform, opacity',
          transition: 'opacity 320ms ease-out',
          background:
            'radial-gradient(circle, rgba(255, 253, 242, 0.22) 0%, rgba(245, 197, 24, 0.12) 32%, transparent 70%)',
          mixBlendMode: 'screen',
        }}
        className="absolute top-0 left-0 rounded-full"
      />
    </div>
  );
};
