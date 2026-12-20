import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { useDeviceTier } from '../../hooks/useDeviceTier';
import { toPersianDigits } from '../../utils/persian';

interface CountUpStatProps {
  target: number;
  decimals?: number;
  durationMs?: number;
  className?: string;
}

export const CountUpStat: React.FC<CountUpStatProps> = ({
  target,
  decimals = 0,
  durationMs = 1100,
  className = '',
}) => {
  const { tier } = useDeviceTier();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const [val, setVal] = useState(tier === 'low' ? target : 0);

  useEffect(() => {
    if (tier === 'low') {
      setVal(target);
      return;
    }
    if (!inView) return;

    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(target * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, durationMs, tier]);

  const formatted =
    decimals > 0
      ? toPersianDigits(val.toFixed(decimals))
      : new Intl.NumberFormat('fa-IR').format(Math.round(val));

  return (
    <span ref={ref} className={`num-tabular ${className}`}>
      {formatted}
    </span>
  );
};
