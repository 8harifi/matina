import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { useDeviceTier } from '../../hooks/useDeviceTier';
import { useRouter } from '../../store/RouterContext';
import { SPRING } from '../../lib/motion';
import { AmethystSilkAura } from '../motion/AmethystSilkAura';
import { MagneticButton } from '../motion/MagneticButton';

const CHAPTERS = [
  {
    num: '۰۱',
    eyebrow: 'تولید مستقیم کارگاهی',
    title: 'عباهای خاص با دوخت تمیز و دقیق',
    description:
      'از عبا صنم با خرجکار طلاکوب تا کالکشن عباهای ژاکارد طرح پروانه و عبا الورا جولیا لمه‌دار؛ تمامی مدل‌ها در کارگاه اختصاصی متینا حجاب با برش دقیق و پارچه‌های درجه‌یک دوخته می‌شوند.',
    image: '/images/real/abaya-jacquard.jpg',
    accent: '#B399BE',
    stat: 'سایزبندی تا سایز ۵۰',
  },
  {
    num: '۰۲',
    eyebrow: 'هنر سوزن‌دوزی',
    title: 'ست‌های وست و شومیز کرپ الیزه',
    description:
      'ترکیب لطافت کرپ الیزه و مازراتی با وست‌های تماماً سوزن‌دوزی‌شده در ۶ رنگ جذاب؛ ساخته‌شده برای درخشش در مهمانی‌ها، عید و استایل‌های خاص شما.',
    image: '/images/real/elise-collection.jpg',
    accent: '#E2C992',
    stat: 'کالکشن ویژه فصل',
  },
  {
    num: '۰۳',
    eyebrow: 'دوخت مزونی',
    title: 'مانتوهای گلدوزی و زیرچادری راحت',
    description:
      'از مانتو پاپیون که با استقبال بی‌نظیر شما به شارژ مجدد رسید تا مانتو پاییزه ترنم با قد قابل تغییر؛ همراه با خرید ۴ قسطی اسنپ‌پی و ارسال به سراسر کشور.',
    image: '/images/real/manto-papion-hq.jpg',
    accent: '#C5A059',
    stat: 'خرید ۴ قسطی اسنپ‌پی',
  },
];

export const ScrollNarrativeShowcase: React.FC = () => {
  const { allowScrollParallax } = useDeviceTier();
  const { goStory, goShop } = useRouter();
  const stageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  });
  const p = useSpring(scrollYProgress, SPRING.parallax);

  // Image transitions
  const img0Opacity = useTransform(p, [0, 0.28, 0.4], [1, 1, 0]);
  const img0Scale = useTransform(p, [0, 0.4], [1.0, 1.12]);
  const img0RotateY = useTransform(p, [0, 0.4], [0, -14]);

  const img1Opacity = useTransform(p, [0.24, 0.38, 0.62, 0.74], [0, 1, 1, 0]);
  const img1Scale = useTransform(p, [0.24, 0.5, 0.74], [1.14, 1.0, 1.1]);
  const img1RotateY = useTransform(p, [0.24, 0.5, 0.74], [14, 0, -12]);

  const img2Opacity = useTransform(p, [0.58, 0.72, 1], [0, 1, 1]);
  const img2Scale = useTransform(p, [0.58, 1], [1.14, 1.0]);
  const img2RotateY = useTransform(p, [0.58, 0.85, 1], [14, 0, 0]);

  // Text transitions
  const txt0Opacity = useTransform(p, [0, 0.26, 0.36], [1, 1, 0]);
  const txt0Y = useTransform(p, [0, 0.36], [0, -32]);

  const txt1Opacity = useTransform(p, [0.28, 0.4, 0.6, 0.7], [0, 1, 1, 0]);
  const txt1Y = useTransform(p, [0.28, 0.4, 0.7], [32, 0, -32]);

  const txt2Opacity = useTransform(p, [0.62, 0.74, 1], [0, 1, 1]);
  const txt2Y = useTransform(p, [0.62, 0.76, 1], [32, 0, 0]);

  // Subtle background aura hue shift
  const bgHue = useTransform(
    p,
    [0, 0.5, 1],
    [
      'radial-gradient(ellipse at 30% 45%, rgba(138,88,168,0.38) 0%, #1F1129 52%, #140A1C 100%)',
      'radial-gradient(ellipse at 65% 50%, rgba(197,160,89,0.24) 0%, #241330 52%, #140A1C 100%)',
      'radial-gradient(ellipse at 40% 60%, rgba(107,76,122,0.42) 0%, #1B0E24 55%, #120819 100%)',
    ]
  );

  // Progress bar scale
  const railScaleY = useTransform(p, [0, 1], [0.05, 1]);

  // Big drifting numeral watermark
  const numX = useTransform(p, [0, 1], [40, -40]);

  if (!allowScrollParallax) {
    // Crisp accessible static version for low-end devices
    return (
      <section className="py-14 bg-[#1F1129] text-[#F8F4F0]">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 space-y-8">
          {CHAPTERS.map((ch) => (
            <div key={ch.num} className="grid sm:grid-cols-2 gap-6 items-center">
              <img
                src={ch.image}
                alt={ch.title}
                className="w-full aspect-[3/4] max-h-[380px] object-cover object-top rounded-2xl"
              />
              <div className="space-y-3">
                <span className="text-[12px] text-[#E2C992]">{ch.eyebrow}</span>
                <h3 className="font-editorial text-[26px]">{ch.title}</h3>
                <p className="text-[14px] text-[#CFC3D6] leading-[1.9]">{ch.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <div ref={stageRef} className="relative h-[260vh] bg-[#140A1C]">
      <motion.section
        style={{ background: bgHue }}
        className="sticky top-14 lg:top-[78px] h-[calc(100svh-56px)] lg:h-[calc(100svh-78px)] w-full overflow-hidden flex items-center text-[#F8F4F0]"
      >
        <AmethystSilkAura variant="dark" intensity={0.95} className="z-0" />

        {/* Huge Drifting Architectural Watermark */}
        <motion.span
          aria-hidden="true"
          style={{ x: numX }}
          className="font-editorial pointer-events-none select-none absolute -bottom-16 start-8 text-[200px] lg:text-[320px] text-white/[0.03] leading-none"
        >
          متینا
        </motion.span>

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-4 md:px-8 lg:px-12 grid lg:grid-cols-12 gap-6 lg:gap-12 items-center">
          {/* Right (Start in RTL): Morphing Story Narrative */}
          <div className="lg:col-span-6 flex items-start gap-5 lg:gap-8 order-2 lg:order-1">
            {/* Scroll-linked Vertical Champagne Rail */}
            <div className="hidden sm:flex flex-col items-center gap-3 pt-2 shrink-0">
              <span className="text-[11px] font-medium text-[#E2C992] num-tabular">۰۱</span>
              <div className="w-[2px] h-40 lg:h-52 rounded-full bg-white/15 overflow-hidden">
                <motion.div
                  style={{ scaleY: railScaleY, transformOrigin: 'top center' }}
                  className="w-full h-full bg-gradient-to-b from-[#E2C992] via-[#C5A059] to-[#B399BE]"
                />
              </div>
              <span className="text-[11px] font-medium text-[#CFC3D6] num-tabular">۰۳</span>
            </div>

            {/* Stacked Morphing Copy Frames */}
            <div className="relative flex-1 min-h-[220px] sm:min-h-[260px] lg:min-h-[320px]">
              {[
                { ch: CHAPTERS[0], opacity: txt0Opacity, y: txt0Y },
                { ch: CHAPTERS[1], opacity: txt1Opacity, y: txt1Y },
                { ch: CHAPTERS[2], opacity: txt2Opacity, y: txt2Y },
              ].map(({ ch, opacity, y }) => (
                <motion.div
                  key={ch.num}
                  style={{ opacity, y }}
                  className="absolute inset-0 flex flex-col justify-center space-y-3 sm:space-y-4 pointer-events-none"
                >
                  <div className="inline-flex items-center gap-2 text-[12px] font-medium text-[#E2C992]">
                    <span className="num-tabular px-2.5 py-0.5 rounded-full border border-[#E2C992]/40 bg-white/5">
                      فصل {ch.num}
                    </span>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{ch.eyebrow}</span>
                  </div>

                  <h2
                    className="font-editorial text-[#F8F4F0]"
                    style={{ fontSize: 'clamp(1.75rem, 3.6vw, 3.2rem)', lineHeight: 1.42 }}
                  >
                    {ch.title}
                  </h2>

                  <p className="text-[13.5px] sm:text-[15px] leading-[1.9] text-[#CFC3D6] max-w-lg">
                    {ch.description}
                  </p>

                  <p className="text-[12.5px] font-medium text-[#E2C992]/90 pt-1">{ch.stat}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Left: 3D Perspective Morphing Editorial Arch Stage */}
          <div
            className="lg:col-span-6 order-1 lg:order-2 flex justify-center"
            style={{ perspective: 1100 }}
          >
            <div className="relative w-[220px] sm:w-[290px] lg:w-[390px] aspect-[3/4]">
              {/* Ambient Gold Ring */}
              <div
                aria-hidden="true"
                className="matina-glow-pulse pointer-events-none absolute -inset-4 rounded-t-full rounded-b-3xl border border-[#E2C992]/25"
              />

              {[
                { ch: CHAPTERS[0], opacity: img0Opacity, scale: img0Scale, rotateY: img0RotateY },
                { ch: CHAPTERS[1], opacity: img1Opacity, scale: img1Scale, rotateY: img1RotateY },
                { ch: CHAPTERS[2], opacity: img2Opacity, scale: img2Scale, rotateY: img2RotateY },
              ].map(({ ch, opacity, scale, rotateY }) => (
                <motion.div
                  key={ch.num}
                  style={{ opacity, scale, rotateY, transformStyle: 'preserve-3d' }}
                  className="absolute inset-0 rounded-t-full rounded-b-2xl overflow-hidden border border-[#C5A059]/35 shadow-[0_32px_70px_-20px_rgba(0,0,0,0.7)] will-change-transform"
                >
                  <img
                    src={ch.image}
                    alt={ch.title}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#140A1C]/50 via-transparent to-transparent" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Action Strip */}
        <div className="absolute bottom-4 lg:bottom-8 inset-x-0 z-20 flex items-center justify-center gap-3 px-4">
          <MagneticButton
            onClick={goStory}
            className="btn-sheen h-11 px-6 rounded-full bg-[#F8F4F0] hover:bg-[#E2C992] text-[#1E1126] text-[13px] font-semibold inline-flex items-center gap-2 shadow-lg transition-colors"
          >
            <span>داستان کامل متینا</span>
            <ArrowLeft className="w-4 h-4" />
          </MagneticButton>
          <button
            type="button"
            onClick={() => goShop('all')}
            className="h-11 px-5 rounded-full bg-white/10 hover:bg-white/18 backdrop-blur-md border border-white/25 text-[#F8F4F0] text-[13px] font-medium transition-colors"
          >
            ورود به فروشگاه
          </button>
        </div>
      </motion.section>
    </div>
  );
};
