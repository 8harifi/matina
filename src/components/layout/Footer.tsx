import React, { useState } from 'react';
import { MapPin, Clock, ChevronDown, ShieldCheck, Award, ExternalLink, Send } from 'lucide-react';
import { BRAND, FOOTER_INFO } from '../../data/catalog';
import { BrandLogo } from './Header';
import { useStore } from '../../store/StoreContext';
import { useRouter } from '../../store/RouterContext';
import { useDeviceTier, type MotionPref } from '../../hooks/useDeviceTier';

export const Footer: React.FC = () => {
  const { openTracking, openSizeGuide } = useStore();
  const { goShop, goStory } = useRouter();
  const { preference, prefersReducedMotion, setPreference } = useDeviceTier();
  const [openAcc, setOpenAcc] = useState<string | null>(null);

  const cycleMotionPref = () => {
    const order: MotionPref[] = ['auto', 'reduced', 'full'];
    const next = order[(order.indexOf(preference) + 1) % order.length];
    setPreference(next);
  };

  const motionLabel = prefersReducedMotion
    ? 'انیمیشن: سبک (تنظیم سیستم)'
    : preference === 'reduced'
    ? 'انیمیشن: سبک'
    : preference === 'full'
    ? 'انیمیشن: کامل'
    : 'انیمیشن: خودکار';

  const quickLinks = [
    { label: 'فروشگاه کامل', action: () => goShop('all') },
    { label: 'داستان متینا', action: goStory },
    { label: 'شال ابریشم طبیعی', action: () => goShop('silk-shawls') },
    { label: 'عبا و چادر مجلسی', action: () => goShop('abaya-chador') },
    { label: 'مانتو و ست عبایی', action: () => goShop('manto-sets') },
    { label: 'اکسسوری مرواریدی', action: () => goShop('accessories') },
  ];

  const careLinks = [
    { label: 'پیگیری سفارش', action: () => openTracking('') },
    { label: 'راهنمای سایز و قد', action: () => openSizeGuide('abaya') },
    {
      label: 'سوالات متداول',
      action: () => document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth' }),
    },
    { label: 'شرایط تعویض و مرجوعی', action: () => openTracking('') },
  ];

  return (
    <footer className="bg-[#1F1129] text-[#CFC3D6] pt-16 pb-[calc(88px+env(safe-area-inset-bottom))] lg:pb-10 border-t border-white/10 relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo light />
            <p className="text-[13.5px] leading-[1.95] text-[#CFC3D6] max-w-sm">
              {BRAND.story}
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={BRAND.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="h-9 px-3.5 rounded-full border border-white/20 hover:border-[#C5A059] hover:text-[#E2C992] inline-flex items-center gap-2 text-[12px] transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4.5" />
                  <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
                </svg>
                <span dir="ltr">{BRAND.socials.instagramHandle}</span>
              </a>
              <a
                href={BRAND.socials.eitaa}
                target="_blank"
                rel="noreferrer"
                className="h-9 px-3.5 rounded-full border border-white/20 hover:border-[#C5A059] hover:text-[#E2C992] inline-flex items-center gap-1.5 text-[12px] transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>ایتا</span>
              </a>
              <a
                href={BRAND.socials.bale}
                target="_blank"
                rel="noreferrer"
                className="h-9 px-3.5 rounded-full border border-white/20 hover:border-[#C5A059] hover:text-[#E2C992] inline-flex items-center gap-1.5 text-[12px] transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>بله</span>
              </a>
            </div>
          </div>

          {/* Desktop Quick Links */}
          <div className="hidden lg:block lg:col-span-2 space-y-4">
            <h4 className="text-[14px] font-semibold text-[#F8F4F0]">دسترسی سریع</h4>
            <ul className="space-y-2.5 text-[13.5px]">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={item.action}
                    className="hover:text-[#E2C992] transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden lg:block lg:col-span-2 space-y-4">
            <h4 className="text-[14px] font-semibold text-[#F8F4F0]">خدمات مشتریان</h4>
            <ul className="space-y-2.5 text-[13.5px]">
              {careLinks.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={item.action}
                    className="hover:text-[#E2C992] transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Mobile Accordions */}
          <div className="lg:hidden divide-y divide-white/10 border-y border-white/10">
            {[
              { id: 'quick', title: 'دسترسی سریع', items: quickLinks },
              { id: 'care', title: 'خدمات مشتریان', items: careLinks },
            ].map((section) => {
              const isOpen = openAcc === section.id;
              return (
                <div key={section.id}>
                  <button
                    type="button"
                    onClick={() => setOpenAcc(isOpen ? null : section.id)}
                    className="w-full py-4 flex items-center justify-between text-[14px] font-medium text-[#F8F4F0]"
                  >
                    <span>{section.title}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#E2C992] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <ul className="pb-4 space-y-2.5 text-[13.5px] text-[#CFC3D6]">
                      {section.items.map((item) => (
                        <li key={item.label}>
                          <button type="button" onClick={item.action} className="hover:text-[#E2C992]">
                            {item.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>

          {/* Boutique Info & Trust Seals */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-[14px] font-semibold text-[#F8F4F0]">{FOOTER_INFO.boutiqueTitle}</h4>
            <div className="space-y-2.5 text-[13px] text-[#CFC3D6]">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-1" strokeWidth={1.6} />
                <span>{FOOTER_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#C5A059] shrink-0" strokeWidth={1.6} />
                <span>{FOOTER_INFO.workingHours}</span>
              </p>
              <div className="flex items-center gap-2.5 pt-1">
                <a
                  href={BRAND.socials.neshan}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-white/8 hover:bg-white/15 border border-white/15 text-[11.5px] text-[#E2C992] inline-flex items-center gap-1 transition-colors"
                >
                  <span>مسیریابی نشان</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href={BRAND.socials.balad}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-white/8 hover:bg-white/15 border border-white/15 text-[11.5px] text-[#E2C992] inline-flex items-center gap-1 transition-colors"
                >
                  <span>مسیریابی بلد</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <div className="w-24 h-20 rounded-xl bg-white/[0.06] border border-white/15 flex flex-col items-center justify-center gap-1 text-center px-2">
                <ShieldCheck className="w-6 h-6 text-[#E2C992]" strokeWidth={1.4} />
                <span className="text-[10.5px] text-[#CFC3D6]">نماد اعتماد</span>
              </div>
              <div className="w-24 h-20 rounded-xl bg-white/[0.06] border border-white/15 flex flex-col items-center justify-center gap-1 text-center px-2">
                <Award className="w-6 h-6 text-[#E2C992]" strokeWidth={1.4} />
                <span className="text-[10.5px] text-[#CFC3D6]">ضمانت اصالت</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 lg:ps-16 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-[#A897B3]">
          <p>{FOOTER_INFO.copyright}</p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <span>پرداخت امن شتاب · ارسال اکسپرس و بیمه‌شده</span>
            <span aria-hidden="true" className="hidden sm:inline text-white/20">
              |
            </span>
            {prefersReducedMotion ? (
              <span className="text-[#A897B3]/85">{motionLabel}</span>
            ) : (
              <button
                type="button"
                onClick={cycleMotionPref}
                aria-label="تغییر سطح انیمیشن و جلوه‌های بصری"
                className="text-[#A897B3] hover:text-[#E2C992] transition-colors underline-offset-4 hover:underline"
              >
                {motionLabel}
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
