import React from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { useDeviceTier } from '../../hooks/useDeviceTier';
import { SPRING } from '../../lib/motion';

export interface TiltCard3DProps {
  children: React.ReactNode;
  maxTilt?: number;
  perspective?: number;
  sheen?: boolean;
  sheenColor?: string;
  radiusClass?: string;
  springConfig?: { stiffness: number; damping: number; mass?: number };
  disabled?: boolean;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
}

export const TiltCard3D: React.FC<TiltCard3DProps> = ({
  children,
  maxTilt = 5,
  perspective = 900,
  sheen = true,
  sheenColor = 'rgba(255, 250, 240, 0.24)',
  radiusClass = 'rounded-2xl',
  springConfig = SPRING.tilt,
  disabled = false,
  className = '',
  onClick,
}) => {
  const { allow3DTilt } = useDeviceTier();
  const active = allow3DTilt && !disabled;

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(50);
  const rawSheenOpacity = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, springConfig);
  const rotateY = useSpring(rawRotateY, springConfig);
  const sheenOpacity = useSpring(rawSheenOpacity, { stiffness: 200, damping: 28 });

  const sheenBg = useMotionTemplate`radial-gradient(320px circle at ${sheenX}% ${sheenY}%, ${sheenColor}, transparent 68%)`;

  if (!active) {
    return (
      <div className={className} onClick={onClick}>
        {children}
      </div>
    );
  }

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawRotateX.set((0.5 - py) * 2 * maxTilt);
    rawRotateY.set((px - 0.5) * 2 * maxTilt);
    sheenX.set(px * 100);
    sheenY.set(py * 100);
    rawSheenOpacity.set(1);
  };

  const handleLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawSheenOpacity.set(0);
  };

  return (
    <div
      style={{ perspective }}
      className={className}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onClick={onClick}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative h-full w-full"
      >
        {children}
        {sheen && (
          <motion.div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 z-20 ${radiusClass} mix-blend-soft-light`}
            style={{
              background: sheenBg,
              opacity: sheenOpacity,
              transform: 'translateZ(18px)',
            }}
          />
        )}
      </motion.div>
    </div>
  );
};
