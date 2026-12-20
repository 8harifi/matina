import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import { CATEGORIES } from '../../data/catalog';
import { useRouter } from '../../store/RouterContext';
import { toPersianDigits } from '../../utils/persian';
import { EditorialReveal } from '../motion/EditorialReveal';

export const CategoriesSection: React.FC = () => {
  const { goShop } = useRouter();

  return (
    <section id="categories" className="py-12 lg:py-20 bg-[#FAF8FC]">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12">
        <div className="flex items-end justify-between gap-4 mb-7 lg:mb-10">
          <div>
            <p className="text-[12px] font-medium text-[#7D5E26] mb-1.5">انتخاب سریع</p>
            <EditorialReveal
              as="h2"
              className="font-editorial text-[#1E1126]"
              style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.5rem)', lineHeight: 1.44 }}
            >
              دسته‌بندی‌های برگزیده
            </EditorialReveal>
          </div>
          <button
            type="button"
            onClick={() => goShop('all')}
            className="inline-flex items-center gap-1 text-[13px] font-medium text-[#4A235A] hover:text-[#381845] transition-colors whitespace-nowrap pb-1"
          >
            <span>همه محصولات</span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile horizontal snap rail with peek / Desktop 3D Arch Fan-In row */}
        <div
          className="flex lg:grid lg:grid-cols-6 gap-3.5 lg:gap-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory -mx-4 px-4 lg:mx-0 lg:px-0 no-scrollbar pb-2"
          style={{ perspective: 1100 }}
        >
          {CATEGORIES.map((cat, idx) => (
            <motion.button
              key={cat.slug}
              type="button"
              initial={{ opacity: 0, y: 36, rotateY: 22, scale: 0.92 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0, scale: 1 }}
              whileHover={{ y: -8, scale: 1.03 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.65, delay: idx * 0.075, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => goShop(cat.slug)}
              className="group shrink-0 w-[40vw] sm:w-[28vw] lg:w-auto snap-start text-start flex flex-col items-center will-change-transform"
            >
              <div className="relative w-full aspect-[3/4] rounded-t-full rounded-b-2xl overflow-hidden bg-[#EFE9F5] border border-[#3A2B42]/10 shadow-[0_10px_28px_-18px_rgba(30,17,38,0.22)]">
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1F1129]/82 via-[#1F1129]/12 to-transparent" />
                <div className="absolute inset-x-3 bottom-3.5 text-center text-[#F8F4F0]">
                  <p className="text-[13.5px] lg:text-[14px] font-semibold leading-snug">
                    {cat.shortName}
                  </p>
                  <p className="num-tabular text-[11px] text-[#E2C992]/90 mt-0.5">
                    {toPersianDigits(cat.count)} اثر منتخب
                  </p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};
