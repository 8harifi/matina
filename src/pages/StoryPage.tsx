import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowDown, Sparkles } from 'lucide-react';
import { useDeviceTier } from '../hooks/useDeviceTier';
import { useRouter } from '../store/RouterContext';
import { EASE, SPRING } from '../lib/motion';
import { AmethystSilkAura } from '../components/motion/AmethystSilkAura';
import { BrandMedallion3D } from '../components/motion/BrandMedallion3D';
import { EditorialReveal } from '../components/motion/EditorialReveal';
import { CountUpStat } from '../components/motion/CountUpStat';
import { MagneticButton } from '../components/motion/MagneticButton';
import { TiltCard3D } from '../components/motion/TiltCard3D';

const PALETTE_STORY = [
  { name: 'آمتیست رویال', hex: '#4A235A', note: 'امضای اصالت و عمق شبانه' },
  { name: 'یاسی مه‌آلود', hex: '#B399BE', note: 'آرامشِ لطیف نورِ صبح' },
  { name: 'عاجی مرواریدی', hex: '#F0EAE0', note: 'پاکیِ بی‌تکلفِ صدف' },
  { name: 'شامپاینی گرم', hex: '#CFB691', note: 'درخششِ ملایم طلای مات' },
  { name: 'مشکی شب', hex: '#1C1620', note: 'وقارِ همیشگی ابریشم' },
];

export const StoryPage: React.FC = () => {
  const { goShop, goHome } = useRouter();
  const { allowScrollParallax } = useDeviceTier();

  const timelineRef = useRef<HTMLDivElement>(null);
  const fanDeckRef = useRef<HTMLElement>(null);
  const spectrumRef = useRef<HTMLElement>(null);
  const craftRef = useRef<HTMLElement>(null);

  const { scrollYProgress: tlProgress } = useScroll({
    target: timelineRef,
    offset: ['start center', 'end center'],
  });
  const spineScaleY = useSpring(tlProgress, SPRING.progress);

  // Chapter 2: 3D Fan Deck Scroll Animation
  const { scrollYProgress: fanRaw } = useScroll({
    target: fanDeckRef,
    offset: ['start end', 'end start'],
  });
  const fanP = useSpring(fanRaw, SPRING.parallax);
  const leftCardRotate = useTransform(fanP, [0.1, 0.5, 0.9], [0, -14, -20]);
  const leftCardX = useTransform(fanP, [0.1, 0.5, 0.9], [0, -110, -155]);
  const rightCardRotate = useTransform(fanP, [0.1, 0.5, 0.9], [0, 14, 20]);
  const rightCardX = useTransform(fanP, [0.1, 0.5, 0.9], [0, 110, 155]);
  const centerCardScale = useTransform(fanP, [0.1, 0.5, 0.9], [0.92, 1.06, 1.0]);

  // Chapter 3: Scroll-Driven Spectrum Background Shift
  const { scrollYProgress: specRaw } = useScroll({
    target: spectrumRef,
    offset: ['start end', 'end start'],
  });
  const specP = useSpring(specRaw, SPRING.parallax);
  const specBg = useTransform(
    specP,
    [0, 0.33, 0.66, 1],
    [
      'linear-gradient(135deg, #1F1129 0%, #341A42 100%)',
      'linear-gradient(135deg, #4A235A 0%, #7C5A8D 100%)',
      'linear-gradient(135deg, #5E436E 0%, #B399BE 100%)',
      'linear-gradient(135deg, #1F1129 0%, #4A235A 100%)',
    ]
  );

  // Chapter 4: Asymmetric Parallax Atelier Images
  const { scrollYProgress: craftRaw } = useScroll({
    target: craftRef,
    offset: ['start end', 'end start'],
  });
  const craftP = useSpring(craftRaw, SPRING.parallax);
  const craftImg1Y = useTransform(craftP, [0, 1], [40, -40]);
  const craftImg2Y = useTransform(craftP, [0, 1], [-30, 50]);

  const jumpTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <div className="bg-[#140A1C] text-[#F8F4F0] overflow-x-clip">
      {/* === OPENING CINEMATIC HERO === */}
      <section className="relative min-h-[calc(100svh-78px)] flex flex-col items-center justify-center text-center px-4 sm:px-8 overflow-hidden">
        <AmethystSilkAura variant="dark" intensity={1} />

        {/* Radial Royal Plum Aura */}
        <div
          aria-hidden="true"
          className="matina-glow-pulse pointer-events-none absolute top-1/2 start-1/2 translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(138,88,168,0.38) 0%, rgba(197,160,89,0.12) 42%, transparent 72%)',
          }}
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: EASE.silk }}
          className="relative z-10 mb-7"
        >
          <BrandMedallion3D size={110} className="matina-float" />
        </motion.div>

        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: EASE.silk }}
          className="relative z-10 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-[#E2C992]/35 text-[#E2C992] text-[12px] font-medium mb-6"
        >
          <Sparkles className="w-3.5 h-3.5" />
          از ۱۴۰۱ تا امروز · روایت خلق یک مزون معاصر
        </motion.span>

        <EditorialReveal
          as="h1"
          mode="mount"
          delay={0.22}
          className="relative z-10 font-editorial text-[#F8F4F0] mb-5"
          style={{ fontSize: 'clamp(2.6rem, 6.2vw, 5.2rem)', lineHeight: 1.32 }}
        >
          داستان متینا
        </EditorialReveal>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.42, ease: EASE.silk }}
          className="relative z-10 text-[15px] sm:text-[17px] leading-[1.95] text-[#CFC3D6] max-w-xl"
        >
          روایتی از جست‌وجو میان ابریشم‌های اصیل، عشق به رنگ‌های آرام و ساختن پوششی که وقارِ شرقی را به زبانِ طراحی مدرن بازگو می‌کند.
        </motion.p>

        <motion.button
          type="button"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85 }}
          onClick={() => jumpTo('chapter-1')}
          className="relative z-10 mt-14 inline-flex flex-col items-center gap-2 text-[12px] text-[#E2C992] hover:text-white transition-colors"
        >
          <span>برای سفر در زمان اسکرول کنید</span>
          <ArrowDown className="w-5 h-5 animate-bounce" />
        </motion.button>
      </section>

      {/* === DESKTOP FLOATING CHAPTER NAV === */}
      <nav
        aria-label="فصل‌های داستان متینا"
        className="hidden 2xl:flex fixed top-1/2 -translate-y-1/2 start-5 z-30 flex-col gap-3 bg-[#140A1C]/55 backdrop-blur-md border border-white/10 rounded-full px-3 py-4"
      >
        {[
          { id: 'chapter-1', year: '۱۴۰۱' },
          { id: 'chapter-2', year: '۱۴۰۲' },
          { id: 'chapter-3', year: '۱۴۰۳' },
          { id: 'chapter-4', year: '۱۴۰۴' },
          { id: 'chapter-5', year: '۱۴۰۵' },
        ].map((ch) => (
          <button
            key={ch.id}
            type="button"
            onClick={() => jumpTo(ch.id)}
            className="group flex items-center gap-2 text-[11px] num-tabular text-[#CFC3D6]/70 hover:text-[#E2C992] transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-white/30 group-hover:bg-[#E2C992] group-hover:scale-125 transition-all" />
            <span>{ch.year}</span>
          </button>
        ))}
      </nav>

      {/* === TIMELINE WRAPPER WITH GLOWING SCROLL SPINE === */}
      <div ref={timelineRef} className="relative">
        {/* Central Vertical Champagne Gold Spine */}
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute top-0 bottom-0 start-1/2 translate-x-1/2 w-[2px] bg-white/10 z-0"
        >
          <motion.div
            style={{ scaleY: spineScaleY, transformOrigin: 'top center' }}
            className="w-full h-full bg-gradient-to-b from-[#E2C992] via-[#B399BE] to-[#C5A059]"
          />
        </div>

        {/* === CHAPTER 1: 1401 — THE SPARK === */}
        <section
          id="chapter-1"
          className="relative py-20 lg:py-32 scroll-mt-16 overflow-hidden"
        >
          <span
            aria-hidden="true"
            className="font-editorial pointer-events-none select-none absolute top-8 end-6 text-[130px] lg:text-[240px] text-white/[0.03] leading-none num-tabular"
          >
            ۱۴۰۱
          </span>
          <div className="relative z-10 max-w-[1320px] mx-auto px-4 md:px-8 lg:px-12 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.85, ease: EASE.silk }}
              className="lg:col-span-5 space-y-5"
            >
              <span className="num-tabular inline-block px-3.5 py-1 rounded-full bg-[#4A235A]/60 border border-[#E2C992]/35 text-[#E2C992] text-[12px] font-medium">
                فصل اول · دو خواهر کارآفرین
              </span>
              <h2
                className="font-editorial text-[#F8F4F0]"
                style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.9rem)', lineHeight: 1.42 }}
              >
                سلام به تویی که داستانمون رو می‌خونی...
              </h2>
              <p className="text-[14.5px] sm:text-[15.5px] leading-[2] text-[#CFC3D6]">
                همه‌چیز با تحسین کردنِ کسانی شروع شد که یک برند واقعی را از صفر ساختند. ما دو خواهر کارآفرین با یک چرخ خیاطی ساده و رؤیای ساختن لباس‌هایی که هم پوشیده باشد و هم به‌طرز چشمگیری شیک، دست‌به‌کار شدیم.
              </p>
              <p className="text-[14.5px] leading-[2] text-[#A897B3]">
                شعار ما از همان روز اول یکی بود: <strong className="text-[#E2C992]">«زندگی کوتاه‌تر از اینه که لباس شیک نپوشی!»</strong>
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.92, rotateY: 14 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.9, ease: EASE.silk }}
              style={{ perspective: 1000 }}
              className="lg:col-span-7 flex justify-center lg:justify-end"
            >
              <TiltCard3D maxTilt={8} radiusClass="rounded-t-full rounded-b-3xl" className="w-full max-w-[440px]">
                <div className="relative aspect-[3/4] rounded-t-full rounded-b-3xl overflow-hidden border border-[#C5A059]/35 shadow-[0_32px_70px_-20px_rgba(0,0,0,0.75)]">
                  <img
                    src="/images/real/shomiz-vest-set.jpg"
                    alt="دو خواهر کارآفرین و بوتیک متینا حجاب در کرمان"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </TiltCard3D>
            </motion.div>
          </div>
        </section>

        {/* === CHAPTER 2: 1402 — 3D FANNED FABRIC DECK === */}
        <section
          ref={fanDeckRef}
          id="chapter-2"
          className="relative py-20 lg:py-32 scroll-mt-16 overflow-hidden bg-[#1A0E24]"
        >
          <div className="relative z-10 max-w-[1320px] mx-auto px-4 md:px-8 lg:px-12 text-center space-y-6">
            <span className="num-tabular inline-block px-3.5 py-1 rounded-full bg-[#4A235A]/60 border border-[#E2C992]/35 text-[#E2C992] text-[12px] font-medium">
              فصل دوم · ۱۴۰۲
            </span>
            <EditorialReveal
              as="h2"
              className="font-editorial text-[#F8F4F0] max-w-2xl mx-auto"
              style={{ fontSize: 'clamp(1.9rem, 3.3vw, 3rem)', lineHeight: 1.42 }}
            >
              از چرخ خیاطی ساده تا تولید انبوه
            </EditorialReveal>
            <p className="text-[14.5px] sm:text-[15.5px] leading-[1.95] text-[#CFC3D6] max-w-2xl mx-auto">
              پشت هر عکس زیبای پیج، ساعت‌ها دوخت، سختی‌های شروع تولید انبوه و تلاش مداوم برای خلق محصولات خاص و باکیفیت است؛ از عباهای کرپ الیزه و ژاکارد وارداتی تا وست‌های سوزن‌دوزی بهار و نور و مانتوهای گلدوزی پاپیون.
            </p>

            {/* 3D Scroll-Fanned Real Product Deck */}
            <div
              className="relative h-[320px] sm:h-[420px] lg:h-[490px] flex items-center justify-center mt-10"
              style={{ perspective: 1200 }}
            >
              {/* Right fanned card */}
              <motion.div
                style={
                  allowScrollParallax
                    ? { rotateZ: rightCardRotate, x: rightCardX }
                    : { rotateZ: 12, x: 70 }
                }
                className="absolute w-[170px] sm:w-[235px] lg:w-[290px] aspect-[3/4] rounded-2xl overflow-hidden border border-[#E2C992]/30 shadow-2xl will-change-transform"
              >
                <img
                  src="/images/real/manto-papion-hq.jpg"
                  alt="مانتو گلدوزی پاپیون متینا حجاب"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-3 inset-x-3 text-center text-[12px] font-medium text-[#1E1126] bg-white/88 backdrop-blur-sm py-1 rounded-full">
                  مانتو پاپیون
                </span>
              </motion.div>

              {/* Left fanned card */}
              <motion.div
                style={
                  allowScrollParallax
                    ? { rotateZ: leftCardRotate, x: leftCardX }
                    : { rotateZ: -12, x: -70 }
                }
                className="absolute w-[170px] sm:w-[235px] lg:w-[290px] aspect-[3/4] rounded-2xl overflow-hidden border border-[#E2C992]/30 shadow-2xl will-change-transform"
              >
                <img
                  src="/images/real/elise-collection.jpg"
                  alt="ست وست و شومیز الیزه متینا حجاب"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-3 inset-x-3 text-center text-[12px] font-medium text-[#1E1126] bg-white/88 backdrop-blur-sm py-1 rounded-full">
                  ست وست و شومیز الیزه
                </span>
              </motion.div>

              {/* Center Hero Card */}
              <motion.div
                style={allowScrollParallax ? { scale: centerCardScale } : undefined}
                className="relative z-10 w-[190px] sm:w-[260px] lg:w-[320px] aspect-[3/4] rounded-2xl overflow-hidden border-2 border-[#E2C992]/55 shadow-[0_32px_70px_-18px_rgba(0,0,0,0.8)] will-change-transform"
              >
                <img
                  src="/images/real/abaya-sanam.jpg"
                  alt="عبای مجلسی صنم متینا حجاب"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-3 inset-x-3 text-center text-[12.5px] font-semibold text-[#F8F4F0] bg-[#1F1129]/88 backdrop-blur-sm py-1.5 rounded-full border border-[#E2C992]/35">
                  عبا صنم · پرفروش متینا
                </span>
              </motion.div>
            </div>
          </div>
        </section>

        {/* === CHAPTER 3: 1403 — COLOR SPECTRUM MORPH === */}
        <motion.section
          ref={spectrumRef}
          id="chapter-3"
          style={allowScrollParallax ? { background: specBg } : undefined}
          className="relative py-20 lg:py-32 scroll-mt-16 overflow-hidden bg-[#4A235A]"
        >
          <div className="relative z-10 max-w-[1320px] mx-auto px-4 md:px-8 lg:px-12 text-center space-y-8">
            <span className="num-tabular inline-block px-3.5 py-1 rounded-full bg-white/15 border border-[#E2C992]/40 text-[#F8F4F0] text-[12px] font-medium">
              فصل سوم · ۱۴۰۳
            </span>
            <EditorialReveal
              as="h2"
              className="font-editorial text-[#F8F4F0] max-w-2xl mx-auto"
              style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.9rem)', lineHeight: 1.42 }}
            >
              خلق پالت رنگ امضای «آمتیست»
            </EditorialReveal>
            <p className="text-[14.5px] sm:text-[15.5px] leading-[1.95] text-[#F8F4F0]/88 max-w-2xl mx-auto">
              به‌جای پیروی از رنگ‌های گذرا و پرهیاهو، پالتی طراحی کردیم که ریشه در سنگ‌های طبیعی و سکوت شبانه دارد؛ پنج رنگِ هماهنگ که هرکدام به‌تنهایی می‌درخشند و در کنار هم مانند یک اثر هنری‌اند.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 pt-4">
              {PALETTE_STORY.map((sw, idx) => (
                <motion.div
                  key={sw.name}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -8, scale: 1.03 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE.silk }}
                  className="bg-black/22 backdrop-blur-md border border-white/20 rounded-2xl p-5 flex flex-col items-center gap-3 text-center"
                >
                  <span
                    className="w-16 h-16 rounded-full border-2 border-white/50 shadow-[0_12px_28px_-8px_rgba(0,0,0,0.45)]"
                    style={{ backgroundColor: sw.hex }}
                  />
                  <p className="text-[14px] font-semibold text-[#F8F4F0]">{sw.name}</p>
                  <p className="text-[12px] text-[#F8F4F0]/80 leading-relaxed">{sw.note}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* === CHAPTER 4: 1404 — ELHIEH ATELIER & CRAFT === */}
        <section
          ref={craftRef}
          id="chapter-4"
          className="relative py-20 lg:py-32 scroll-mt-16 overflow-hidden bg-[#FAF8FC] text-[#1E1126]"
        >
          <div className="max-w-[1320px] mx-auto px-4 md:px-8 lg:px-12 grid lg:grid-cols-12 gap-12 items-center">
            {/* Counter-Parallax Detail Photos */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-6 items-center">
              <motion.div
                style={allowScrollParallax ? { y: craftImg1Y } : undefined}
                className="aspect-[3/4] rounded-3xl overflow-hidden shadow-[0_24px_56px_-24px_rgba(30,17,38,0.3)] border border-[#3A2B42]/10 will-change-transform"
              >
                <img
                  src="/images/real/vest-bahar.jpg"
                  alt="وست سوزن‌دوزی بهار متینا حجاب"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <motion.div
                style={allowScrollParallax ? { y: craftImg2Y } : undefined}
                className="aspect-[3/4] rounded-3xl overflow-hidden shadow-[0_24px_56px_-24px_rgba(30,17,38,0.3)] border border-[#3A2B42]/10 mt-10 will-change-transform"
              >
                <img
                  src="/images/real/abaya-jacquard.jpg"
                  alt="عبای ژاکارد پروانه متینا حجاب"
                  className="w-full h-full object-cover object-top"
                />
              </motion.div>
            </div>

            {/* Atelier Narrative & Animated Stats */}
            <div className="lg:col-span-6 space-y-6">
              <span className="num-tabular inline-block px-3.5 py-1 rounded-full bg-[#EFE9F5] border border-[#4A235A]/15 text-[#4A235A] text-[12px] font-medium">
                فصل چهارم · ۱۴۰۴
              </span>
              <EditorialReveal
                as="h2"
                className="font-editorial text-[#1E1126]"
                style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.85rem)', lineHeight: 1.42 }}
              >
                کارگاه دوخت و شعبه حضوری کرمان
              </EditorialReveal>
              <p className="text-[14.5px] sm:text-[15.5px] leading-[1.95] text-[#3A2B42]">
                شعبه حضوری متینا حجاب در <strong>کرمان، بلوار امام حسن مجتبی (ع)، بعد از دانشکده الزهرا، نبش کوچه ۲۲</strong> میزبان شماست. در کنار فروش حضوری، با فعال‌شدن خرید قسطی اسنپ‌پی و ارسال به سراسر کشور، همراه کمد لباس بانوان خوش‌سلیقه ایران هستیم.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-3">
                {[
                  { value: 68700, suffix: '+', label: 'همراه در اینستاگرام' },
                  { value: 591, suffix: '', label: 'پست و مجموعه تولیدی' },
                  { value: 19, suffix: '', label: 'دسته و هایلایت فعال' },
                  { value: 4, suffix: ' قسط', label: 'خرید آسان با اسنپ‌پی' },
                ].map((st) => (
                  <div
                    key={st.label}
                    className="bg-white rounded-2xl p-5 border border-[#3A2B42]/10 shadow-xs"
                  >
                    <p className="font-editorial text-[32px] sm:text-[38px] text-[#4A235A] leading-none">
                      <CountUpStat target={st.value} />
                      <span>{st.suffix}</span>
                    </p>
                    <p className="text-[12.5px] text-[#5B4B64] mt-2">{st.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* === CHAPTER 5: 1405 — GRAND FINALE === */}
        <section
          id="chapter-5"
          className="relative py-24 lg:py-36 scroll-mt-16 text-center px-4 overflow-hidden"
          style={{
            background:
              'radial-gradient(ellipse at 50% 45%, rgba(107,76,122,0.45) 0%, #1F1129 52%, #120819 100%)',
          }}
        >
          <AmethystSilkAura variant="dark" intensity={1} />
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="num-tabular inline-block px-3.5 py-1 rounded-full bg-white/10 border border-[#E2C992]/40 text-[#E2C992] text-[12px] font-medium">
              فصل پنجم · ۱۴۰۵
            </span>
            <EditorialReveal
              as="h2"
              className="font-editorial text-[#F8F4F0]"
              style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.6rem)', lineHeight: 1.38 }}
            >
              فصلِ بعدیِ این داستان، با حضورِ شما نوشته می‌شود
            </EditorialReveal>
            <p className="text-[15px] leading-[1.95] text-[#CFC3D6]">
              کالکشن پاییز و زمستان «آمتیست» هم‌اکنون در فروشگاه آنلاین متینا در دسترس است.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-3">
              <MagneticButton
                onClick={() => goShop('all')}
                className="btn-sheen h-[54px] px-9 rounded-full bg-[#F8F4F0] hover:bg-[#E2C992] text-[#1E1126] text-[14.5px] font-semibold inline-flex items-center gap-2 shadow-xl transition-colors"
              >
                <span>کشف فروشگاه متینا</span>
                <ArrowLeft className="w-4 h-4" />
              </MagneticButton>
              <button
                type="button"
                onClick={goHome}
                className="h-[54px] px-7 rounded-full bg-white/10 hover:bg-white/18 border border-white/25 text-[#F8F4F0] text-[14px] font-medium transition-colors"
              >
                بازگشت به صفحه اصلی
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
