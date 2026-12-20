import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowLeft, ArrowDown, Check, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_COPY } from '../../data/catalog';
import { useDeviceTier } from '../../hooks/useDeviceTier';
import { useStore } from '../../store/StoreContext';
import { useRouter } from '../../store/RouterContext';
import { EASE, SPRING } from '../../lib/motion';
import { formatToman } from '../../utils/persian';
import { EditorialReveal } from '../motion/EditorialReveal';
import { MagneticButton } from '../motion/MagneticButton';
import { AmethystSilkAura } from '../motion/AmethystSilkAura';

interface HeroSectionProps {
  ready?: boolean;
}

interface HeroLook {
  num: string;
  productId: string;
  eyebrow: string;
  caption: string;
  image: string;
  bgGlow: string;
}

const HERO_LOOKS: HeroLook[] = [
  {
    num: '۰۱',
    productId: 'mat-aba-sanam',
    eyebrow: 'کرپ الیزه · خرجکار طلاکوب',
    caption: 'عبای مجلسی «صنم» متینا حجاب',
    image: '/images/real/abaya-sanam.jpg',
    bgGlow: 'rgba(138, 88, 168, 0.34)',
  },
  {
    num: '۰۲',
    productId: 'mat-set-elise',
    eyebrow: 'کالکشن ۶ رنگ · سوزن‌دوزی',
    caption: 'ست وست و شومیز کرپ الیزه',
    image: '/images/real/elise-collection.jpg',
    bgGlow: 'rgba(74, 35, 90, 0.38)',
  },
  {
    num: '۰۳',
    productId: 'mat-mnt-papion',
    eyebrow: 'شارژ مجدد · گلدوزی طلایی',
    caption: 'مانتو مزونی گلدوزی «پاپیون»',
    image: '/images/real/manto-papion-hq.jpg',
    bgGlow: 'rgba(197, 160, 89, 0.28)',
  },
];

const AUTO_INTERVAL_MS = 5400;

export const HeroSection: React.FC<HeroSectionProps> = ({ ready = true }) => {
  const { products } = useStore();
  const { goShop, goStory, goProduct } = useRouter();
  const { allowScrollParallax, allow3DTilt } = useDeviceTier();
  const heroRef = useRef<HTMLElement>(null);

  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const activeLook = HERO_LOOKS[activeIdx];
  const prevLook = HERO_LOOKS[(activeIdx + HERO_LOOKS.length - 1) % HERO_LOOKS.length];
  const nextLook = HERO_LOOKS[(activeIdx + 1) % HERO_LOOKS.length];
  const linkedProduct = products.find((p) => p.id === activeLook.productId) || products[0];

  // Auto-cycle hero lookbook deck
  useEffect(() => {
    if (paused) return;
    const t = window.setInterval(() => {
      setActiveIdx((i) => (i + 1) % HERO_LOOKS.length);
    }, AUTO_INTERVAL_MS);
    return () => window.clearInterval(t);
  }, [paused]);

  // Scroll parallax
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const sp = useSpring(scrollYProgress, SPRING.parallax);
  const stageScrollY = useTransform(sp, [0, 1], [0, 56]);
  const copyScrollY = useTransform(sp, [0, 1], [0, -34]);
  const copyOpacity = useTransform(sp, [0, 0.9], [1, 0.45]);

  // Mouse-driven 3D stage parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 120, damping: 24 });
  const smy = useSpring(my, { stiffness: 120, damping: 24 });

  const archRotateY = useTransform(smx, [-1, 1], [-8, 8]);
  const archRotateX = useTransform(smy, [-1, 1], [6, -6]);
  const backCardX = useTransform(smx, [-1, 1], [14, -14]);
  const backCardY = useTransform(smy, [-1, 1], [10, -10]);
  const pillX = useTransform(smx, [-1, 1], [-14, 14]);
  const pillY = useTransform(smy, [-1, 1], [-10, 10]);
  const watermarkX = useTransform(smx, [-1, 1], [22, -22]);
  const watermarkY = useTransform(smy, [-1, 1], [12, -12]);

  const handleStageMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!allow3DTilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - rect.left) / rect.width - 0.5) * 2);
    my.set(((e.clientY - rect.top) / rect.height - 0.5) * 2);
  };

  const handleStageLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const goNext = () => setActiveIdx((i) => (i + 1) % HERO_LOOKS.length);
  const goPrev = () => setActiveIdx((i) => (i + HERO_LOOKS.length - 1) % HERO_LOOKS.length);

  return (
    <section
      ref={heroRef}
      id="top"
      onPointerMove={handleStageMove}
      onPointerLeave={handleStageLeave}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden text-[#F8F4F0]"
      style={{
        background:
          'radial-gradient(ellipse at 22% 48%, rgba(107,76,122,0.52) 0%, #241330 46%, #140A1C 100%)',
      }}
    >
      {/* Dynamic Shifting Ambient Halo */}
      <motion.div
        aria-hidden="true"
        animate={{ backgroundColor: activeLook.bgGlow }}
        transition={{ duration: 1.1, ease: EASE.silk }}
        className="pointer-events-none absolute top-1/2 start-[18%] -translate-y-1/2 w-[520px] h-[520px] rounded-full blur-[110px] opacity-75"
      />

      {/* Flowing Amethyst Silk Ribbon & Pearl Dust Canvas */}
      <AmethystSilkAura variant="dark" intensity={0.9} className="z-0" />

      {/* Subtle Giant Rotating Celestial Hairline Rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 end-[-140px] lg:end-[2%] -translate-y-1/2 w-[460px] h-[460px] lg:w-[680px] lg:h-[680px] opacity-25"
      >
        <svg viewBox="0 0 600 600" className="w-full h-full matina-slow-spin">
          <circle
            cx="300"
            cy="300"
            r="268"
            fill="none"
            stroke="#E2C992"
            strokeWidth="0.8"
            strokeDasharray="6 14"
          />
          <circle cx="300" cy="300" r="224" fill="none" stroke="#B399BE" strokeWidth="0.6" />
          <circle cx="300" cy="32" r="4" fill="#E2C992" />
          <circle cx="568" cy="300" r="3" fill="#B399BE" />
        </svg>
      </div>
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute top-1/2 end-[8%] -translate-y-1/2 w-[520px] h-[520px] opacity-18"
      >
        <svg viewBox="0 0 500 500" className="w-full h-full matina-slow-spin-reverse">
          <circle
            cx="250"
            cy="250"
            r="230"
            fill="none"
            stroke="#C5A059"
            strokeWidth="0.6"
            strokeDasharray="2 10"
          />
          <circle cx="250" cy="20" r="3" fill="#C5A059" />
        </svg>
      </div>

      {/* Drifting Giant Calligraphy Watermark */}
      <motion.span
        aria-hidden="true"
        style={allow3DTilt ? { x: watermarkX, y: watermarkY } : undefined}
        className="font-editorial pointer-events-none select-none absolute -top-12 start-4 lg:start-10 text-[150px] sm:text-[220px] lg:text-[310px] text-white/[0.035] leading-none"
      >
        متینا
      </motion.span>

      {/* Main Stage Grid */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 pt-8 pb-14 lg:py-0 lg:min-h-[calc(100svh-114px)] lg:max-h-[820px] flex items-center">
        <div className="w-full grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* === RIGHT (Start in RTL): Editorial Typography & Interactive Switcher === */}
          <motion.div
            style={allowScrollParallax ? { y: copyScrollY, opacity: copyOpacity } : undefined}
            className="lg:col-span-6 space-y-5 lg:space-y-6 text-center lg:text-start order-2 lg:order-1"
          >
            {/* Rotating Eyebrow Pill */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.55, delay: 0.04, ease: EASE.silk }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#E2C992]/35 text-[#E2C992] text-[12px] font-medium shadow-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E2C992] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C5A059]" />
              </span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeLook.num}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28 }}
                >
                  <span className="hidden sm:inline">{HERO_COPY.eyebrow} · </span>
                  {activeLook.eyebrow}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            {/* Monumental Masked Persian Headline */}
            <div className="relative">
              <EditorialReveal
                as="h1"
                mode="mount"
                ready={ready}
                delay={0.1}
                splitLines
                className="font-editorial text-[#F8F4F0]"
                style={{
                  fontSize: 'clamp(2.2rem, 4.6vw, 4.35rem)',
                  lineHeight: 1.38,
                }}
              >
                {HERO_COPY.headline}
              </EditorialReveal>
              {/* Animated Gold Signature Brush Line */}
              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={ready ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
                transition={{ duration: 0.9, delay: 0.52, ease: EASE.silk }}
                className="h-[2px] w-36 lg:w-48 mt-3 mx-auto lg:mx-0 origin-right rounded-full"
                style={{
                  background:
                    'linear-gradient(270deg, #E2C992 0%, #C5A059 55%, transparent 100%)',
                }}
              />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.65, delay: 0.3, ease: EASE.silk }}
              className="text-[14px] sm:text-[15.5px] lg:text-[16px] leading-[1.95] text-[#CFC3D6] max-w-[490px] mx-auto lg:mx-0"
            >
              {HERO_COPY.subtitle}
            </motion.p>

            {/* Dual Luxury CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.6, delay: 0.38, ease: EASE.silk }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1"
            >
              <MagneticButton
                onClick={() => goShop('all')}
                className="btn-sheen h-[52px] px-8 rounded-full bg-[#F8F4F0] hover:bg-[#E2C992] text-[#1E1126] text-[14.5px] font-semibold inline-flex items-center gap-2.5 shadow-[0_16px_38px_-12px_rgba(226,201,146,0.45)] transition-colors"
              >
                <span>{HERO_COPY.primaryCta}</span>
                <ArrowLeft className="w-4 h-4" />
              </MagneticButton>

              <button
                type="button"
                onClick={goStory}
                className="h-[52px] px-7 rounded-full bg-white/10 hover:bg-white/18 backdrop-blur-md border border-[#E2C992]/40 text-[#F8F4F0] text-[14px] font-medium inline-flex items-center gap-2 transition-colors"
              >
                <Sparkles className="w-4 h-4 text-[#E2C992]" />
                <span>داستان متینا</span>
              </button>
            </motion.div>

            {/* Interactive Look Switcher Rail (۰۱ / ۰۲ / ۰۳ with Auto-Progress Bar) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.6, delay: 0.48, ease: EASE.silk }}
              className="pt-4 lg:pt-6 flex flex-col items-center lg:items-start gap-3"
            >
              <div className="flex items-center gap-4">
                {HERO_LOOKS.map((look, i) => {
                  const isActive = i === activeIdx;
                  return (
                    <button
                      key={look.num}
                      type="button"
                      onClick={() => setActiveIdx(i)}
                      className="group flex flex-col items-start gap-1.5 min-w-[68px] sm:min-w-[82px]"
                    >
                      <span
                        className={`num-tabular text-[12px] transition-colors ${
                          isActive
                            ? 'text-[#E2C992] font-semibold'
                            : 'text-[#CFC3D6]/60 group-hover:text-white'
                        }`}
                      >
                        {look.num}
                      </span>
                      <span className="relative h-[2px] w-full rounded-full bg-white/15 overflow-hidden">
                        {isActive && (
                          <motion.span
                            key={`${activeIdx}-${paused}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: paused ? 0.5 : 1 }}
                            transition={{
                              duration: paused ? 0.3 : AUTO_INTERVAL_MS / 1000,
                              ease: 'linear',
                            }}
                            className="absolute inset-0 origin-right bg-gradient-to-l from-[#E2C992] to-[#B399BE]"
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
                <div className="hidden sm:flex items-center gap-1.5 ps-2">
                  <button
                    type="button"
                    aria-label="لوک قبلی"
                    onClick={goPrev}
                    className="w-8 h-8 rounded-full border border-white/20 hover:border-[#E2C992] flex items-center justify-center text-white/80 hover:text-[#E2C992] transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="لوک بعدی"
                    onClick={goNext}
                    className="w-8 h-8 rounded-full border border-white/20 hover:border-[#E2C992] flex items-center justify-center text-white/80 hover:text-[#E2C992] transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="hidden lg:flex items-center gap-6 text-[12px] text-[#CFC3D6]/85 pt-2">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#E2C992]" strokeWidth={2.3} />
                  ارسال رایگان بالای ۲.۵ میلیون
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#E2C992]" strokeWidth={2.3} />
                  بسته‌بندی کادویی معطر
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* === LEFT: Interactive 3D Layered Couture Arch Stage === */}
          <motion.div
            style={allowScrollParallax ? { y: stageScrollY } : undefined}
            className="lg:col-span-6 order-1 lg:order-2 flex justify-center items-center py-2 lg:py-8"
          >
            <div
              className="relative w-[275px] sm:w-[340px] lg:w-[400px] xl:w-[430px] aspect-[3/4]"
              style={{ perspective: 1300 }}
            >
              {/* Peeking Back-Left Card */}
              <motion.button
                type="button"
                aria-label={`مشاهده ${nextLook.caption}`}
                onClick={goNext}
                style={allow3DTilt ? { x: backCardX, y: backCardY } : undefined}
                animate={{
                  rotate: -9,
                  scale: 0.88,
                  opacity: 0.65,
                }}
                whileHover={{ rotate: -6, scale: 0.92, opacity: 0.9 }}
                transition={{ duration: 0.55, ease: EASE.silk }}
                className="hidden sm:block absolute -start-10 lg:-start-14 top-6 w-full h-full rounded-t-full rounded-b-3xl overflow-hidden border border-[#E2C992]/25 shadow-2xl origin-bottom cursor-pointer"
              >
                <img
                  src={nextLook.image}
                  alt=""
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-[#1F1129]/45" />
              </motion.button>

              {/* Peeking Back-Right Card */}
              <motion.button
                type="button"
                aria-label={`مشاهده ${prevLook.caption}`}
                onClick={goPrev}
                style={allow3DTilt ? { x: pillX, y: backCardY } : undefined}
                animate={{
                  rotate: 8,
                  scale: 0.85,
                  opacity: 0.5,
                }}
                whileHover={{ rotate: 5, scale: 0.9, opacity: 0.82 }}
                transition={{ duration: 0.55, ease: EASE.silk }}
                className="hidden sm:block absolute -end-8 lg:-end-12 top-10 w-full h-full rounded-t-full rounded-b-3xl overflow-hidden border border-[#B399BE]/25 shadow-2xl origin-bottom cursor-pointer"
              >
                <img
                  src={prevLook.image}
                  alt=""
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-[#1F1129]/55" />
              </motion.button>

              {/* Main Tilting 3D Arch Stage */}
              <motion.div
                style={
                  allow3DTilt
                    ? {
                        rotateY: archRotateY,
                        rotateX: archRotateX,
                        transformStyle: 'preserve-3d',
                      }
                    : undefined
                }
                initial={{ opacity: 0, scale: 0.9, y: 28 }}
                animate={ready ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.9, y: 28 }}
                transition={{ duration: 0.95, ease: EASE.silk }}
                className="relative w-full h-full cursor-pointer"
                onClick={() => goProduct(activeLook.productId)}
              >
                {/* Offset Golden Hairline Arch Frame */}
                <div
                  aria-hidden="true"
                  style={allow3DTilt ? { transform: 'translateZ(-18px)' } : undefined}
                  className="pointer-events-none absolute -inset-2.5 sm:-inset-3.5 rounded-t-full rounded-b-[2rem] border border-[#E2C992]/40"
                />

                {/* Active Arch Photo with Seamless Crossfade (no blank flash) */}
                <div className="relative w-full h-full rounded-t-full rounded-b-3xl overflow-hidden border border-[#E2C992]/45 shadow-[0_36px_80px_-20px_rgba(0,0,0,0.82)] bg-[#1F1129]">
                  <AnimatePresence initial={false}>
                    <motion.img
                      key={activeLook.productId}
                      src={activeLook.image}
                      alt={activeLook.caption}
                      fetchPriority="high"
                      initial={{ opacity: 0, scale: 1.07 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.99 }}
                      transition={{ duration: 0.65, ease: EASE.silk }}
                      className="absolute inset-0 w-full h-full object-cover object-top"
                    />
                  </AnimatePresence>

                  {/* Soft Satin Rim Sheen */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140A1C]/70 via-transparent to-white/[0.06]"
                  />
                </div>

                {/* Floating Look Number Jewel */}
                <div
                  style={allow3DTilt ? { transform: 'translateZ(36px)' } : undefined}
                  className="matina-float absolute top-5 end-5 w-11 h-11 rounded-full bg-[#1F1129]/88 backdrop-blur-md border border-[#E2C992]/55 flex items-center justify-center shadow-lg pointer-events-none"
                >
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={activeLook.num}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="num-tabular text-[13px] font-semibold text-[#E2C992]"
                    >
                      {activeLook.num}
                    </motion.span>
                  </AnimatePresence>
                </div>

                {/* Floating Interactive Product Pill */}
                {linkedProduct && (
                  <motion.button
                    type="button"
                    style={allow3DTilt ? { x: pillX, y: pillY, transform: 'translateZ(42px)' } : undefined}
                    onClick={(e) => {
                      e.stopPropagation();
                      goProduct(linkedProduct.id);
                    }}
                    className="matina-float absolute -bottom-5 start-1/2 translate-x-1/2 sm:start-auto sm:-end-6 sm:translate-x-0 w-[94%] sm:w-[278px] p-2.5 rounded-2xl bg-[#1F1129]/90 hover:bg-[#2B1838] backdrop-blur-xl border border-[#E2C992]/40 shadow-[0_22px_50px_-14px_rgba(0,0,0,0.75)] flex items-center gap-3 text-start transition-colors"
                  >
                    <img
                      src={activeLook.image}
                      alt={linkedProduct.title}
                      className="w-12 h-14 rounded-xl object-cover object-top shrink-0 border border-white/15"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[12px] font-semibold text-[#F8F4F0] leading-snug line-clamp-2">
                        {activeLook.caption}
                      </p>
                      <p className="num-tabular text-[11.5px] font-medium text-[#E2C992] mt-0.5">
                        {formatToman(linkedProduct.price)} تومان
                      </p>
                    </div>
                    <ChevronLeft className="w-4 h-4 text-[#E2C992] shrink-0" />
                  </motion.button>
                )}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Discovery Cue (Desktop) */}
      <motion.button
        type="button"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 0.9 }}
        onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })}
        className="hidden lg:flex absolute bottom-4 start-1/2 translate-x-1/2 z-20 flex-col items-center gap-1 text-[11px] text-[#CFC3D6]/75 hover:text-[#E2C992] transition-colors"
      >
        <span>کاوش کالکشن</span>
        <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
      </motion.button>
    </section>
  );
};
