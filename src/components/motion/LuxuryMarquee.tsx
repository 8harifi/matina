import React from 'react';
import { Sparkles } from 'lucide-react';

const ITEMS = [
  'کالکشن پاییز و زمستان آمتیست',
  'ابریشم طبیعی ایتالیایی',
  'دوخت تماماً دست مزونی',
  'بسته‌بندی هدیه‌ی معطر متینا',
  'ارسال اکسپرس تهران و سراسر ایران',
  'ضمانت اصالت پارچه',
];

export const LuxuryMarquee: React.FC = () => {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div
      aria-hidden="true"
      className="matina-marquee-wrap relative bg-[#1F1129] border-y border-[#C5A059]/30 py-3.5 overflow-hidden select-none"
    >
      <div className="pointer-events-none absolute inset-y-0 start-0 w-16 bg-gradient-to-l from-transparent to-[#1F1129] z-10" />
      <div className="pointer-events-none absolute inset-y-0 end-0 w-16 bg-gradient-to-r from-transparent to-[#1F1129] z-10" />

      <div className="matina-marquee-track flex items-center gap-8 sm:gap-12">
        {repeated.map((text, idx) => (
          <span
            key={text + idx}
            className="inline-flex items-center gap-8 sm:gap-12 text-[13px] sm:text-[14px] font-medium text-[#F8F4F0]/90 whitespace-nowrap"
          >
            <span>{text}</span>
            <Sparkles className="w-3.5 h-3.5 text-[#E2C992] shrink-0" />
          </span>
        ))}
      </div>
    </div>
  );
};
