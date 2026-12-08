import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Lock, QrCode, ShieldCheck, X } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { BrandInsignia } from './BrandInsignia';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RegistrationModal: React.FC<RegistrationModalProps> = ({
  isOpen,
  onClose,
}) => {
  const reducedMotion = usePrefersReducedMotion();
  const hasUrl = Boolean(
    eventConfig.registrationUrl && eventConfig.registrationUrl.trim().length > 0
  );
  const hasQrImage = Boolean(
    eventConfig.registrationQrImage &&
      eventConfig.registrationQrImage.trim().length > 0
  );

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="registration-modal-title"
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          {/* Backdrop */}
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#040608]/85 backdrop-blur-md"
            aria-hidden="true"
          />

          {/* Modal Panel */}
          <motion.div
            initial={
              reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }
            }
            animate={
              reducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }
            }
            exit={
              reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }
            }
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg bg-[#0D1117] border border-[#F5C518]/50 p-6 sm:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.85),0_0_45px_rgba(245,197,24,0.12)] tactical-corners"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
              <div className="flex items-center gap-3">
                <BrandInsignia size={32} />
                <div>
                  <span className="block font-mono-tech text-[10px] tracking-[0.22em] text-[#F5C518] uppercase">
                    RECRUITMENT PROTOCOL // {eventConfig.protocolName}
                  </span>
                  <h2
                    id="registration-modal-title"
                    className="font-display text-2xl sm:text-3xl font-bold tracking-[0.05em] text-[#F5F5F5] uppercase mt-0.5"
                  >
                    {eventConfig.brandName} REGISTRATION
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close registration modal"
                className="w-9 h-9 flex items-center justify-center border border-white/15 bg-[#141A22] text-[#A5ADB8] hover:border-[#F5C518] hover:text-[#F5C518] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Key Confirmed Enlistment Chips */}
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="bg-[#141A22] border border-white/10 px-3.5 py-2.5">
                <span className="block font-mono-tech text-[9px] tracking-[0.2em] text-[#68727E] uppercase">
                  INDIVIDUAL FEE
                </span>
                <span className="mt-0.5 block font-mono-tech text-xs sm:text-sm font-bold text-[#F5C518]">
                  ₹500 / PERSON
                </span>
              </div>
              <div className="bg-[#141A22] border border-white/10 px-3.5 py-2.5">
                <span className="block font-mono-tech text-[9px] tracking-[0.2em] text-[#68727E] uppercase">
                  SQUAD SIZE
                </span>
                <span className="mt-0.5 block font-mono-tech text-xs sm:text-sm font-bold text-[#F5F5F5]">
                  02 – 04 MEMBERS
                </span>
              </div>
            </div>

            {/* Prominent QR Display / Clearly Marked Placeholder */}
            <div className="mt-6 flex flex-col items-center">
              <div className="w-full bg-[#10151B] border border-white/12 p-6 flex flex-col items-center text-center">
                {hasQrImage ? (
                  <div className="p-3 bg-white border-2 border-[#F5C518] shadow-[0_0_24px_rgba(245,197,24,0.2)]">
                    <img
                      src={eventConfig.registrationQrImage!}
                      alt="Turbo Horizon 1.0 Registration QR Code"
                      className="w-48 h-48 object-contain"
                    />
                  </div>
                ) : (
                  <div className="w-48 h-48 border-2 border-dashed border-[#F5C518]/45 bg-[#080A0D] flex flex-col items-center justify-center p-4">
                    <QrCode
                      className="w-14 h-14 text-[#F5C518]/75 mb-3"
                      aria-hidden="true"
                    />
                    <span className="font-mono-tech text-[10px] font-bold tracking-[0.18em] text-[#F5C518] uppercase">
                      QR CODE PLACEHOLDER
                    </span>
                    <span className="mt-1.5 font-mono-tech text-[9px] tracking-[0.08em] text-[#A5ADB8] leading-relaxed">
                      Upload actual QR image and set{' '}
                      <code className="text-[#F5F5F5]">registrationQrImage</code> in{' '}
                      <code className="text-[#F5F5F5]">eventConfig.ts</code>
                    </span>
                  </div>
                )}

                <span className="mt-3 font-mono-tech text-[10px] tracking-[0.2em] text-[#A5ADB8] uppercase">
                  {hasQrImage
                    ? 'SCAN QR TO OPEN REGISTRATION PORTAL'
                    : 'DIRECT REGISTRATION PORTAL AVAILABLE BELOW'}
                </span>
              </div>

              {/* REGISTER VIA LINK CTA directly below QR */}
              <div className="w-full mt-5">
                {hasUrl ? (
                  <a
                    href={eventConfig.registrationUrl!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-3 px-6 py-4 bg-[#F5C518] hover:bg-[#FFE047] text-[#080A0D] font-mono-tech text-xs sm:text-sm font-bold tracking-[0.18em] uppercase transition-all btn-sweep shadow-[0_0_32px_rgba(245,197,24,0.3)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5]"
                  >
                    <span>REGISTER VIA LINK</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="w-full inline-flex items-center justify-center gap-3 px-6 py-4 bg-[#1A222C] border border-white/15 text-[#A5ADB8] font-mono-tech text-xs font-semibold tracking-[0.16em] uppercase cursor-not-allowed"
                  >
                    <Lock className="w-4 h-4 text-[#F5C518]/70" aria-hidden="true" />
                    <span>REGISTRATION URL PLACEHOLDER</span>
                  </button>
                )}
              </div>

              {hasUrl && (
                <p className="mt-3 font-mono-tech text-[11px] text-[#A5ADB8] break-all text-center">
                  {eventConfig.registrationUrl}
                </p>
              )}
            </div>

            {/* Footer Reminder */}
            <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2.5 text-xs text-[#A5ADB8]">
              <ShieldCheck className="w-4 h-4 text-[#F5C518] shrink-0" aria-hidden="true" />
              <span>
                Every participant must register and pay ₹500 individually.
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
