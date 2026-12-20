import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { LOOKBOOK_COPY } from '../../data/catalog';
import { useDeviceTier } from '../../hooks/useDeviceTier';
import { useRouter } from '../../store/RouterContext';
import { EASE, SPRING } from '../../lib/motion';
import { AmethystSilkAura } from '../motion/AmethystSilkAura';
import { BrandMedallion3D } from '../motion/BrandMedallion3D';
import { EditorialReveal } from '../motion/EditorialReveal';
import { MagneticButton } from '../motion/MagneticButton';

export const LookbookBand: React.FC = () => {
  const { goShop } = useRouter();
  const { allowScrollParallax } = useDeviceTier();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const p = useSpring(scrollYProgress, SPRING.parallax);

  const watermarkX = useTransform(p, [0, 1], [-28, 28]);
  const portraitY = useTransform(p, [0, 1], [-22, 22]);
  const portraitScale = useTransform(p, [0, 1], [1.1, 1.0]);
  const detail1Y = useTransform(p, [0, 1], [18, -18]);
  const detail2Y = useTransform(p, [0, 1], [32, -26]);

  return (
    <section
      ref={sectionRef}
      id="lookbook"
      className="relative py-16 lg:py-26 text-[#F8F4F0] overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse at 25% 20%, rgba(107,76,122,0.34) 0%, rgba(31,17,41,0) 60%), linear-gradient(180deg, #1F1129 0%, #140A1C 100%)',
      }}
    >
      {/* Lazy-Loaded Ambient Silk Wave & Pearl Dust Canvas */}
      <AmethystSilkAura variant="dark" intensity={1} className="z-0" />

      {/* Ultra-faint Editorial Watermark with horizontal drift */}
      <motion.span
        aria-hidden="true"
        style={allowScrollParallax ? { x: watermarkX } : undefined}
        className="font-editorial select-none pointer-events-none absolute -top-10 end-4 lg:end-10 text-[160px] lg:text-[280px] text-white/[0.035] leading-none will-change-transform"
      >
        متینا
      </motion.span>

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Arch Campaign Portrait + 3D Orbital Seal */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.7, ease: EASE.silk }}
            className="lg:col-span-5 relative"
          >
            <div className="relative max-w-[440px] mx-auto">
              <div className="relative aspect-[3/4] rounded-t-full rounded-b-2xl overflow-hidden border border-[#C5A059]/30 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.65)]">
                <motion.img
                  src="/images/real/shomiz-vest-set.jpg"
                  alt="بوتیک حضوری متینا حجاب در کرمان"
                  loading="lazy"
                  style={allowScrollParallax ? { y: portraitY, scale: portraitScale } : undefined}
                  className="w-full h-full object-cover object-top will-change-transform"
                />
              </div>

              {/* 3D Orbital Coin-Flip Brand Seal */}
              <BrandMedallion3D
                size={104}
                className="matina-float absolute -bottom-5 -start-2 sm:-start-5 z-20"
              />
            </div>
          </motion.div>

          {/* Editorial Copy */}
          <div className="lg:col-span-4 space-y-5 text-center lg:text-start">
            <div className="flex items-center justify-center lg:justify-start gap-3">
              <span className="inline-block text-[12px] font-medium text-[#E2C992]">
                {LOOKBOOK_COPY.eyebrow}
              </span>
            </div>

            <EditorialReveal
              as="h2"
              className="font-editorial text-[#F8F4F0]"
              style={{ fontSize: 'clamp(1.9rem, 3vw, 2.75rem)', lineHeight: 1.44 }}
            >
              {LOOKBOOK_COPY.title}
            </EditorialReveal>

            <p className="text-[14px] text-[#E2C992]/85 font-medium">{LOOKBOOK_COPY.subtitle}</p>
            <hr className="divider-gold max-w-[160px] mx-auto lg:mx-0" />
            <p className="text-[14px] lg:text-[14.5px] leading-[1.95] text-[#CFC3D6]">
              {LOOKBOOK_COPY.story}
            </p>
            <div className="pt-2">
              <MagneticButton
                onClick={() => goShop('all')}
                className="btn-sheen h-[50px] px-7 rounded-md bg-[#F8F4F0] hover:bg-[#E2C992] text-[#1E1126] text-[14px] font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <span>{LOOKBOOK_COPY.cta}</span>
                <ArrowLeft className="w-4 h-4" />
              </MagneticButton>
            </div>
          </div>

          {/* Stacked Detail Gallery with Counter-Drift */}
          <div className="lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 gap-3.5 lg:gap-5">
            <motion.div
              style={allowScrollParallax ? { y: detail1Y } : undefined}
              className="aspect-[4/5] rounded-2xl overflow-hidden border border-white/12 shadow-xl will-change-transform"
            >
              <img
                src="/images/real/vest-bahar.jpg"
                alt="وست سوزن‌دوزی بهار متینا حجاب"
                loading="lazy"
                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
            <motion.div
              style={allowScrollParallax ? { y: detail2Y } : undefined}
              className="aspect-[4/5] rounded-2xl overflow-hidden border border-white/12 shadow-xl will-change-transform"
            >
              <img
                src="/images/real/abaya-elora.jpg"
                alt="عبای مجلسی الورا متینا حجاب"
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
