import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useDeviceTier } from '../../hooks/useDeviceTier';
import { useStore } from '../../store/StoreContext';
import { EASE, SPRING } from '../../lib/motion';

export const ScrollToTopRing: React.FC = () => {
  const { activeOverlay, selectedProductId, sizeGuideOpen } = useStore();
  const { tier } = useDeviceTier();
  const [visible, setVisible] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, SPRING.progress);
  const pathLength = tier === 'low' ? scrollYProgress : smoothProgress;

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const show = visible && !activeOverlay && !selectedProductId && !sizeGuideOpen;

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          aria-label="بازگشت به بالای صفحه"
          initial={{ opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 12 }}
          transition={{ duration: 0.28, ease: EASE.silk }}
          onClick={() =>
            window.scrollTo({ top: 0, behavior: tier === 'low' ? 'auto' : 'smooth' })
          }
          className="group fixed bottom-[calc(76px+env(safe-area-inset-bottom))] start-4 lg:bottom-7 lg:start-7 z-30 w-11 h-11 lg:w-12 lg:h-12 rounded-full bg-[#1F1129]/88 backdrop-blur-md border border-[#C5A059]/25 text-[#F8F4F0] shadow-[0_14px_30px_-10px_rgba(20,10,28,0.5)] flex items-center justify-center hover:border-[#E2C992]/60 transition-colors"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 44 44"
            className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
          >
            <circle
              cx="22"
              cy="22"
              r="19.5"
              fill="none"
              stroke="rgba(226,201,146,0.2)"
              strokeWidth="1.5"
            />
            <motion.circle
              cx="22"
              cy="22"
              r="19.5"
              fill="none"
              stroke="#E2C992"
              strokeWidth="1.6"
              strokeLinecap="round"
              style={{ pathLength }}
            />
          </svg>
          <ArrowUp
            className="w-4 h-4 text-[#E2C992] transition-transform duration-300 group-hover:-translate-y-0.5"
            strokeWidth={1.8}
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
};
