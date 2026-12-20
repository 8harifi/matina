import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useDeviceTier } from '../../hooks/useDeviceTier';
import { SPRING } from '../../lib/motion';

export const ScrollProgressThread: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { tier } = useDeviceTier();
  const { scrollYProgress } = useScroll();
  const smoothScaleX = useSpring(scrollYProgress, SPRING.progress);
  const scaleX = tier === 'low' ? scrollYProgress : smoothScaleX;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute top-0 inset-x-0 h-[3px] z-20 overflow-hidden bg-[#4A235A]/8 ${className}`}
    >
      <motion.div
        style={{ scaleX, transformOrigin: 'right center' }}
        className="relative h-full w-full"
      >
        <div
          className="h-full w-full"
          style={{
            background:
              'linear-gradient(270deg, #4A235A 0%, #8E5CA3 45%, #C5A059 80%, #E2C992 100%)',
          }}
        />
        <span className="absolute top-0 bottom-0 start-0 w-3 bg-white/80 blur-[2px]" />
      </motion.div>
    </div>
  );
};
