import React from 'react';
import { motion } from 'framer-motion';
import { useDeviceTier } from '../../hooks/useDeviceTier';
import {
  DURATION,
  EASE,
  PERSIAN_MASK_HIDDEN,
  PERSIAN_MASK_VISIBLE,
} from '../../lib/motion';

export interface EditorialRevealProps {
  children: React.ReactNode;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div' | 'span';
  mode?: 'mount' | 'inView';
  ready?: boolean;
  delay?: number;
  duration?: number;
  yOffset?: number;
  splitLines?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export const EditorialReveal: React.FC<EditorialRevealProps> = ({
  children,
  as = 'div',
  mode = 'inView',
  ready = true,
  delay = 0,
  duration = DURATION.headlineReveal,
  yOffset = 22,
  splitLines = false,
  className = '',
  style,
}) => {
  const { tier } = useDeviceTier();
  const Tag = as;

  // Low-end / reduced motion: zero reveal delay, pure crisp text
  if (tier === 'low') {
    return (
      <Tag className={className} style={style}>
        {children}
      </Tag>
    );
  }

  if (splitLines && typeof children === 'string') {
    const lines = children.split('\n');
    return (
      <Tag className={className} style={style}>
        {lines.map((line, idx) => (
          <motion.span
            key={line + idx}
            className="block"
            initial={{ opacity: 0.001, y: yOffset, clipPath: PERSIAN_MASK_HIDDEN }}
            {...(mode === 'mount'
              ? {
                  animate: ready
                    ? { opacity: 1, y: 0, clipPath: PERSIAN_MASK_VISIBLE }
                    : { opacity: 0.001, y: yOffset, clipPath: PERSIAN_MASK_HIDDEN },
                }
              : {
                  whileInView: { opacity: 1, y: 0, clipPath: PERSIAN_MASK_VISIBLE },
                  viewport: { once: true, amount: 'some' as const },
                })}
            transition={{
              duration,
              delay: delay + idx * 0.09,
              ease: EASE.silk,
            }}
          >
            {line}
          </motion.span>
        ))}
      </Tag>
    );
  }

  const MotionTag = motion[as];

  return (
    <MotionTag
      className={className}
      style={style}
      initial={{ opacity: 0.001, y: yOffset, clipPath: PERSIAN_MASK_HIDDEN }}
      {...(mode === 'mount'
        ? {
            animate: ready
              ? { opacity: 1, y: 0, clipPath: PERSIAN_MASK_VISIBLE }
              : { opacity: 0.001, y: yOffset, clipPath: PERSIAN_MASK_HIDDEN },
          }
        : {
            whileInView: { opacity: 1, y: 0, clipPath: PERSIAN_MASK_VISIBLE },
            viewport: { once: true, amount: 'some' as const },
          })}
      transition={{ duration, delay, ease: EASE.silk }}
    >
      {children}
    </MotionTag>
  );
};
