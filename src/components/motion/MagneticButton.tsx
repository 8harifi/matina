import React from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useDeviceTier } from '../../hooks/useDeviceTier';
import { SPRING } from '../../lib/motion';

export interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  strength?: number;
  maxOffset?: number;
  children: React.ReactNode;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  strength = 0.22,
  maxOffset = 6,
  children,
  className = '',
  type = 'button',
  ...rest
}) => {
  const { allowMagnetic } = useDeviceTier();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING.magnetic);
  const y = useSpring(rawY, SPRING.magnetic);

  if (!allowMagnetic) {
    return (
      <button type={type} className={className} {...rest}>
        {children}
      </button>
    );
  }

  const clamp = (v: number) => Math.max(-maxOffset, Math.min(maxOffset, v));

  const handleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    rawX.set(clamp(dx));
    rawY.set(clamp(dy));
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.button
      type={type}
      style={{ x, y }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      whileTap={{ scale: 0.97 }}
      className={className}
      {...(rest as Record<string, unknown>)}
    >
      {children}
    </motion.button>
  );
};
