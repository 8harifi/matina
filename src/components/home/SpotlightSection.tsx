import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ShoppingBag, Ruler, Sparkles } from 'lucide-react';
import { FEATURED_SPOTLIGHT } from '../../data/catalog';
import { useDeviceTier } from '../../hooks/useDeviceTier';
import { useStore } from '../../store/StoreContext';
import { SPRING } from '../../lib/motion';
import { formatToman, toPersianDigits } from '../../utils/persian';
import { TiltCard3D } from '../motion/TiltCard3D';
import { EditorialReveal } from '../motion/EditorialReveal';
import { MagneticButton } from '../motion/MagneticButton';

export const SpotlightSection: React.FC = () => {
  const { products, addToCart, openSizeGuide, openProductDetail } = useStore();
  const { allowScrollParallax, allow3DTilt } = useDeviceTier();
  const product = products.find((p) => p.id === FEATURED_SPOTLIGHT.productId) || products[0];
  const [selectedSize, setSelectedSize] = useState(product.sizes[1] || product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const p = useSpring(scrollYProgress, SPRING.parallax);
  const photoY = useTransform(p, [0, 1], [-18, 18]);
  const photoScale = useTransform(p, [0, 1], [1.08, 1.0]);

  return (
    <section ref={sectionRef} className="py-16 lg:py-24 bg-[#FAF8FC]">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Layered 3D Spotlight Frame with Scroll-Driven Perspective */}
          <motion.div
            initial={{ opacity: 0, rotateY: -12, scale: 0.94, y: 24 }}
            whileInView={{ opacity: 1, rotateY: 0, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            style={{ perspective: 1100 }}
            className="lg:col-span-6 relative"
          >
            {/* Ambient Pulsing Gold Aura Behind Spotlight */}
            <div
              aria-hidden="true"
              className="matina-glow-pulse pointer-events-none absolute -inset-6 rounded-[40px] -z-10"
              style={{
                background:
                  'radial-gradient(circle, rgba(197,160,89,0.2) 0%, rgba(107,76,122,0.16) 45%, transparent 72%)',
              }}
            />
            <TiltCard3D
              maxTilt={9}
              perspective={1000}
              radiusClass="rounded-3xl"
              sheenColor="rgba(226, 201, 146, 0.38)"
              springConfig={SPRING.frame3D}
              onClick={() => openProductDetail(product.id)}
              className="relative cursor-pointer"
            >
              {/* Back Layer: Offset Champagne Hairline Plate */}
              <div
                aria-hidden="true"
                style={allow3DTilt ? { transform: 'translateZ(-16px)' } : undefined}
                className="hidden sm:block absolute inset-3 -bottom-3 -start-3 rounded-3xl border border-[#C5A059]/38 pointer-events-none"
              />

              {/* Mid Layer: Clipped Scrolling Image */}
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-[#EFE9F5] border border-[#3A2B42]/10 shadow-[0_24px_60px_-28px_rgba(30,17,38,0.28)] group">
                <motion.img
                  src={selectedColor.image || product.images[0]}
                  alt={product.title}
                  loading="lazy"
                  style={{
                    ...(allowScrollParallax ? { y: photoY, scale: photoScale } : {}),
                    ...(selectedColor.filterCss ? { filter: selectedColor.filterCss } : {}),
                  }}
                  className="w-full h-full object-cover object-top will-change-transform transition-[filter] duration-500"
                />
              </div>

              {/* Front Floating Layer: Limited Edition Pill */}
              <span
                style={allow3DTilt ? { transform: 'translateZ(38px)' } : undefined}
                className="matina-badge-shimmer num-tabular absolute top-4 start-4 z-10 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1F1129]/92 text-[#E2C992] border border-[#C5A059]/40 text-[11.5px] font-medium backdrop-blur-sm shadow-[0_18px_36px_-14px_rgba(20,10,28,0.55)] pointer-events-none"
              >
                <Sparkles className="w-3.5 h-3.5" />
                تولید اختصاصی · خرید قسطی اسنپ‌پی ({toPersianDigits(product.stock)} عدد موجود)
              </span>
            </TiltCard3D>
          </motion.div>

          {/* Story & Quick Shop */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-[12px] font-medium text-[#7D5E26] mb-2">
                {FEATURED_SPOTLIGHT.eyebrow}
              </p>
              <EditorialReveal
                as="h2"
                className="font-editorial text-[#1E1126] mb-2"
                style={{ fontSize: 'clamp(1.85rem, 3vw, 2.7rem)', lineHeight: 1.44 }}
              >
                {FEATURED_SPOTLIGHT.title}
              </EditorialReveal>
              <p className="text-[14px] text-[#6B4C7A] font-medium">
                {FEATURED_SPOTLIGHT.subtitle}
              </p>
            </div>

            <p className="text-[14.5px] leading-[1.95] text-[#3A2B42]">
              {FEATURED_SPOTLIGHT.description}
            </p>

            {/* Hairline Material Details */}
            <dl className="divide-y divide-[#3A2B42]/10 border-y border-[#3A2B42]/10 text-[13.5px]">
              {FEATURED_SPOTLIGHT.details.map((row) => (
                <div
                  key={row.label}
                  className="py-3 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4"
                >
                  <dt className="text-[#6E5F77] sm:w-32 shrink-0">{row.label}:</dt>
                  <dd className="text-[#1E1126] font-medium">{row.value}</dd>
                </div>
              ))}
            </dl>

            {/* Color & Size Quick Shop */}
            <div className="bg-white rounded-2xl p-5 border border-[#3A2B42]/10 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-[12px] text-[#6E5F77] mb-2">
                    رنگ انتخابی:{' '}
                    <span className="text-[#1E1126] font-medium">{selectedColor.name}</span>
                  </p>
                  <div className="flex items-center gap-2.5">
                    {product.colors.map((c) => (
                      <button
                        key={c.name}
                        type="button"
                        aria-label={c.name}
                        onClick={() => setSelectedColor(c)}
                        className={`w-8 h-8 rounded-full border border-black/15 transition-all ${
                          selectedColor.name === c.name
                            ? 'ring-2 ring-[#4A235A] ring-offset-2 scale-105'
                            : 'hover:scale-105'
                        }`}
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                </div>

                <div className="text-end">
                  <p className="text-[11.5px] text-[#6E5F77]">بهای اثر</p>
                  <p className="num-tabular text-[22px] font-bold text-[#1E1126]">
                    {formatToman(product.price)}{' '}
                    <span className="text-[12px] font-normal text-[#6E5F77]">تومان</span>
                  </p>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[12px] text-[#6E5F77]">انتخاب قد عبا:</span>
                  <button
                    type="button"
                    onClick={() => openSizeGuide('abaya')}
                    className="inline-flex items-center gap-1 text-[12px] font-medium text-[#4A235A] hover:underline"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    راهنمای سایز و قد
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`h-11 rounded-lg text-[13px] font-medium border transition-all ${
                        selectedSize === size
                          ? 'bg-[#4A235A] border-[#4A235A] text-white'
                          : 'bg-[#FAF8FC] border-[#3A2B42]/14 text-[#1E1126] hover:border-[#4A235A]/60'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <MagneticButton
                strength={0.14}
                onClick={() => addToCart(product, selectedColor.name, selectedSize, 1)}
                className="btn-sheen w-full h-[52px] rounded-md bg-[#4A235A] hover:bg-[#381845] text-[#F8F4F0] text-[14.5px] font-medium inline-flex items-center justify-center gap-2 transition-colors"
              >
                <ShoppingBag className="w-4 h-4" strokeWidth={1.7} />
                <span>افزودن سریع به سبد خرید</span>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
