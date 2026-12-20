import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { BRAND } from '../../data/catalog';

export const AnnouncementBar: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;
    const timer = window.setInterval(() => {
      setIdx((i) => (i + 1) % BRAND.announcements.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [dismissed]);

  if (dismissed) return null;

  return (
    <div className="relative bg-[#140A1C] text-[#F8F4F0] border-b border-white/10 h-9 flex items-center justify-center px-9 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.p
          key={idx}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="text-[11px] sm:text-[12px] text-[#E2C992]/95 font-normal text-center truncate"
        >
          {BRAND.announcements[idx]}
        </motion.p>
      </AnimatePresence>
      <button
        type="button"
        aria-label="بستن اعلان"
        onClick={() => setDismissed(true)}
        className="absolute end-2.5 top-1/2 -translate-y-1/2 text-white/55 hover:text-white p-1 transition-colors"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
