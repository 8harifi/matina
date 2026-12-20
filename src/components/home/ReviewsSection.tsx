import React from 'react';
import { motion } from 'framer-motion';
import { Star, CheckCircle2, ChevronLeft } from 'lucide-react';
import { REVIEWS } from '../../data/catalog';
import { useStore } from '../../store/StoreContext';
import { EditorialReveal } from '../motion/EditorialReveal';
import { CountUpStat } from '../motion/CountUpStat';
import { TiltCard3D } from '../motion/TiltCard3D';

export const ReviewsSection: React.FC = () => {
  const { openProductDetail } = useStore();

  return (
    <section className="py-14 lg:py-22 bg-[#F3EFF7] border-t border-[#3A2B42]/8">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12">
        <div className="text-center max-w-xl mx-auto mb-10 lg:mb-12">
          <p className="text-[12px] font-medium text-[#7D5E26] mb-1.5">تجربه همراهان متینا</p>
          <EditorialReveal
            as="h2"
            className="font-editorial text-[#1E1126]"
            style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.45rem)', lineHeight: 1.44 }}
          >
            دیدگاه بانوان متینا
          </EditorialReveal>
          <p className="num-tabular text-[13px] text-[#5B4B64] mt-2">
            همراهی بیش از <CountUpStat target={68700} className="font-semibold text-[#4A235A]" /> بانو در اینستاگرام{' '}
            <span dir="ltr" className="font-medium text-[#4A235A]">@matina.hijab</span> · امتیاز{' '}
            <CountUpStat target={4.9} decimals={1} className="font-semibold text-[#4A235A]" /> از ۵
          </p>
        </div>

        {/* Mobile snap carousel / Desktop 3-column grid */}
        <div className="flex lg:grid lg:grid-cols-3 gap-4 lg:gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory -mx-4 px-4 lg:mx-0 lg:px-0 no-scrollbar pb-2">
          {REVIEWS.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 24, rotateX: 8 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.6, delay: idx * 0.09, ease: [0.22, 1, 0.36, 1] }}
              className="shrink-0 w-[85vw] sm:w-[60vw] lg:w-auto snap-start"
            >
              <TiltCard3D
                maxTilt={6}
                perspective={900}
                radiusClass="rounded-2xl"
                sheenColor="rgba(197, 160, 89, 0.2)"
                className="h-full"
              >
                <article className="h-full bg-white rounded-2xl p-6 lg:p-7 border border-[#3A2B42]/10 shadow-[0_14px_34px_-24px_rgba(30,17,38,0.2)] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="flex items-center gap-0.5 text-[#C5A059]">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-[#C5A059]" />
                        ))}
                      </div>
                      <span className="text-[11.5px] text-[#6E5F77]">{review.date}</span>
                    </div>

                    <p className="text-[14px] leading-[1.95] text-[#3A2B42]">«{review.comment}»</p>
                  </div>

                  <div className="pt-5 mt-6 border-t border-[#3A2B42]/8 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="text-[13.5px] font-semibold text-[#1E1126]">
                          {review.name}{' '}
                          <span className="text-[12px] font-normal text-[#6E5F77]">· {review.city}</span>
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#2F5D50] bg-[#ECF3F0] px-2.5 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3 h-3" />
                        خریدار تأییدشده
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => openProductDetail(review.productId)}
                      className="w-full flex items-center gap-2.5 p-2 rounded-xl bg-[#FAF8FC] hover:bg-[#EFE9F5] transition-colors text-start"
                    >
                      <img
                        src={review.image}
                        alt={review.productTitle}
                        className="w-10 h-12 rounded-lg object-cover object-top shrink-0"
                      />
                      <span className="text-[12px] font-medium text-[#3A2B42] line-clamp-1 flex-1">
                        {review.productTitle}
                      </span>
                      <ChevronLeft className="w-4 h-4 text-[#6B4C7A] shrink-0" />
                    </button>
                  </div>
                </article>
              </TiltCard3D>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
