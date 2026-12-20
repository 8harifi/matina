import React from 'react';
import { BRAND } from '../../data/catalog';
import { useDeviceTier } from '../../hooks/useDeviceTier';

export interface BrandMedallion3DProps {
  size?: number;
  className?: string;
}

export const BrandMedallion3D: React.FC<BrandMedallion3DProps> = ({
  size = 96,
  className = '',
}) => {
  const { tier } = useDeviceTier();
  const animate = tier !== 'low';

  return (
    <div
      className={`group select-none cursor-default ${className}`}
      style={{ perspective: 700, width: size, height: size }}
      aria-hidden="true"
    >
      <div className="relative w-full h-full" style={{ transformStyle: 'preserve-3d' }}>
        {/* Outer Orbital Champagne Hairline */}
        <span
          className={`absolute inset-0 rounded-full border border-[#E2C992]/50 ${
            animate ? 'matina-orbit-x' : ''
          }`}
        />

        {/* Counter-Orbital Dashed Brass Ring */}
        <span
          className={`absolute inset-1.5 rounded-full border border-dashed border-[#C5A059]/40 ${
            animate ? 'matina-orbit-y' : ''
          }`}
        />

        {/* Center 3D Coin Seal (Flips on desktop hover) */}
        <div
          className="absolute inset-3 transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:[transform:rotateY(180deg)]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Front Face */}
          <div
            className="absolute inset-0 rounded-full bg-[#1F1129]/92 border border-[#E2C992]/55 backdrop-blur-sm flex flex-col items-center justify-center shadow-[0_14px_32px_-12px_rgba(0,0,0,0.65)]"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <span className="brand-monogram text-[8.5px] sm:text-[9px] text-[#E2C992]">
              {BRAND.nameEn}
            </span>
            <span className="w-1 h-1 rounded-full bg-[#C5A059] mt-1" />
          </div>

          {/* Back Face */}
          <div
            className="absolute inset-0 rounded-full bg-[#4A235A]/95 border border-[#E2C992]/60 flex flex-col items-center justify-center shadow-[0_14px_32px_-12px_rgba(0,0,0,0.65)]"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <span className="font-editorial text-[14px] text-[#F8F4F0] leading-none">
              {BRAND.nameFa}
            </span>
            <span className="num-tabular text-[9px] text-[#E2C992] mt-0.5">۱۴۰۵</span>
          </div>
        </div>
      </div>
    </div>
  );
};
