import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BRAND } from '../../data/catalog';
import { useDeviceTier } from '../../hooks/useDeviceTier';
import { EASE, PERSIAN_MASK_HIDDEN, PERSIAN_MASK_VISIBLE } from '../../lib/motion';

export interface SilkCurtainPreloaderProps {
  onRevealStart?: () => void;
  onComplete?: () => void;
}

export const SilkCurtainPreloader: React.FC<SilkCurtainPreloaderProps> = ({
  onRevealStart,
  onComplete,
}) => {
  const { allowPreloader } = useDeviceTier();
  const [shouldPlay] = useState(() => allowPreloader);
  const [parting, setParting] = useState(false);
  const [done, setDone] = useState(!shouldPlay);

  useEffect(() => {
    if (!shouldPlay) {
      onRevealStart?.();
      onComplete?.();
      return;
    }

    const tPart = window.setTimeout(() => {
      setParting(true);
      onRevealStart?.();
    }, 1050);

    const tDone = window.setTimeout(() => {
      setDone(true);
      onComplete?.();
    }, 1780);

    return () => {
      window.clearTimeout(tPart);
      window.clearTimeout(tDone);
    };
  }, [shouldPlay, onRevealStart, onComplete]);

  if (!shouldPlay || done) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] overflow-hidden ${
        parting ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
    >
      {/* Top Aubergine Satin Curtain */}
      <motion.div
        initial={{ y: '0%' }}
        animate={{ y: parting ? '-104%' : '0%' }}
        transition={{ duration: 0.72, ease: EASE.curtain }}
        className="absolute inset-x-0 top-0 h-1/2 will-change-transform border-b border-[#E2C992]/30"
        style={{
          background:
            'radial-gradient(ellipse at 50% 100%, rgba(107,76,122,0.52) 0%, #1F1129 52%, #140A1C 100%)',
        }}
      >
        <div className="absolute inset-0 satin-overlay opacity-60" />
      </motion.div>

      {/* Bottom Aubergine Satin Curtain */}
      <motion.div
        initial={{ y: '0%' }}
        animate={{ y: parting ? '104%' : '0%' }}
        transition={{ duration: 0.72, ease: EASE.curtain }}
        className="absolute inset-x-0 bottom-0 h-1/2 will-change-transform border-t border-[#E2C992]/30"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(107,76,122,0.52) 0%, #1F1129 52%, #140A1C 100%)',
        }}
      >
        <div className="absolute inset-0 satin-overlay opacity-60" />
      </motion.div>

      {/* Luminous Radial Amethyst Aura */}
      <motion.div
        initial={{ scale: 0.55, opacity: 0 }}
        animate={parting ? { scale: 1.5, opacity: 0 } : { scale: 1.05, opacity: 0.85 }}
        transition={{ duration: 0.85, ease: EASE.silk }}
        className="absolute top-1/2 start-1/2 translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(179,153,190,0.28) 0%, rgba(197,160,89,0.14) 38%, transparent 70%)',
        }}
      />

      {/* Center Sweeping Champagne Seam */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={parting ? { scaleX: 1, opacity: 0 } : { scaleX: 1, opacity: 1 }}
        transition={parting ? { duration: 0.25 } : { duration: 0.6, ease: EASE.silk }}
        className="absolute top-1/2 inset-x-0 h-[1.5px] origin-center -translate-y-1/2"
        style={{
          background:
            'linear-gradient(90deg, transparent 4%, #C5A059 30%, #F8F4F0 50%, #C5A059 70%, transparent 96%)',
        }}
      />

      {/* Center 3D Orbital Ring + Brand Reveal */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
        <div className="relative flex flex-col items-center justify-center w-48 h-48" style={{ perspective: 700 }}>
          <motion.span
            initial={{ scale: 0.6, opacity: 0, rotateX: 66, rotateZ: 0 }}
            animate={
              parting
                ? { scale: 1.35, opacity: 0, rotateX: 66, rotateZ: 180 }
                : { scale: 1, opacity: 0.85, rotateX: 66, rotateZ: 120 }
            }
            transition={{ duration: 1.05, ease: EASE.silk }}
            className="absolute inset-0 rounded-full border border-[#E2C992]/60"
          />
          <motion.span
            initial={{ scale: 0.5, opacity: 0, rotateY: 58, rotateZ: 140 }}
            animate={
              parting
                ? { scale: 1.3, opacity: 0, rotateY: 58, rotateZ: 0 }
                : { scale: 1, opacity: 0.65, rotateY: 58, rotateZ: 20 }
            }
            transition={{ duration: 1.05, ease: EASE.silk }}
            className="absolute inset-4 rounded-full border border-dashed border-[#B399BE]/70"
          />

          <motion.div
            initial={{ opacity: 0.001, y: 22, scale: 0.92, clipPath: PERSIAN_MASK_HIDDEN }}
            animate={
              parting
                ? { opacity: 0, y: -18, scale: 1.06, clipPath: PERSIAN_MASK_VISIBLE }
                : { opacity: 1, y: 0, scale: 1, clipPath: PERSIAN_MASK_VISIBLE }
            }
            transition={
              parting
                ? { duration: 0.3, ease: EASE.settle }
                : { duration: 0.55, delay: 0.12, ease: EASE.silk }
            }
            className="inline-flex items-center gap-2 z-10"
          >
            <span
              className="font-editorial text-[48px] md:text-[62px] text-[#F8F4F0] drop-shadow-[0_6px_24px_rgba(197,160,89,0.45)]"
              style={{ lineHeight: 1.25 }}
            >
              {BRAND.nameFa}
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#C5A059] translate-y-1 shadow-[0_0_16px_rgba(226,201,146,0.9)]" />
          </motion.div>

          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={parting ? { opacity: 0, y: -8 } : { opacity: 0.95, y: 0 }}
            transition={{ duration: 0.45, delay: 0.28, ease: EASE.silk }}
            className="brand-monogram text-[11px] md:text-[12px] text-[#E2C992] mt-1 z-10"
          >
            {BRAND.nameEn}
          </motion.span>
        </div>

        {/* Hairline Loading Progress Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: parting ? 0 : 1 }}
          transition={{ duration: 0.2 }}
          className="w-36 h-[2px] rounded-full bg-white/15 overflow-hidden"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.98, ease: EASE.silk }}
            className="h-full w-full origin-right bg-gradient-to-l from-[#E2C992] via-[#C5A059] to-[#B399BE]"
          />
        </motion.div>
      </div>
    </div>
  );
};
