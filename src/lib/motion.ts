export const EASE = {
  /** Signature quiet-luxury silk deceleration */
  silk: [0.22, 1, 0.36, 1] as const,
  /** Weighted curtain parting & editorial unveiling */
  curtain: [0.76, 0, 0.24, 1] as const,
  /** Gentle exit */
  settle: [0.4, 0, 0.2, 1] as const,
} as const;

export const SPRING = {
  progress: { stiffness: 160, damping: 32, restDelta: 0.001 },
  tilt: { stiffness: 220, damping: 28, mass: 0.6 },
  frame3D: { stiffness: 140, damping: 26, mass: 0.9 },
  magnetic: { stiffness: 260, damping: 22, mass: 0.35 },
  tab: { type: 'spring' as const, stiffness: 380, damping: 36, mass: 0.7 },
  parallax: { stiffness: 110, damping: 30, mass: 0.5 },
} as const;

export const DURATION = {
  preloaderTotal: 1.05,
  headlineReveal: 0.82,
  cardReveal: 0.55,
} as const;

/** Safe vertical reveal masks for Persian script (protects ezafe kasra, dots & descenders) */
export const PERSIAN_MASK_HIDDEN = 'inset(108% -8% -28% -8%)';
export const PERSIAN_MASK_VISIBLE = 'inset(-24% -8% -30% -8%)';
