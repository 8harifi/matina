import React, { useState } from 'react';
import { Sparkles, Gift, Truck, RefreshCw, ChevronDown, Check } from 'lucide-react';
import { FAQ_ITEMS, TRUST_PILLARS } from '../../data/catalog';
import { useStore } from '../../store/StoreContext';

const ICON_MAP = {
  sparkles: Sparkles,
  gift: Gift,
  truck: Truck,
  refresh: RefreshCw,
};

export const TrustAndVipSection: React.FC = () => {
  const { pushToast } = useStore();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [contact, setContact] = useState('');
  const [joined, setJoined] = useState(false);

  const handleVipSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contact.trim().length < 5) {
      pushToast({
        type: 'warning',
        message: 'لطفاً شماره موبایل یا ایمیل معتبر وارد کنید.',
      });
      return;
    }
    setJoined(true);
    pushToast({
      type: 'success',
      message: 'خوش آمدید! کد تخفیف ۱۰٪ شما: MATINA10',
    });
  };

  return (
    <>
      {/* Trust Pillars Row */}
      <section className="bg-white border-y border-[#3A2B42]/8 py-10 lg:py-14">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-x-reverse lg:divide-[#3A2B42]/10">
            {TRUST_PILLARS.map((pillar) => {
              const Icon = ICON_MAP[pillar.icon];
              return (
                <div
                  key={pillar.title}
                  className="flex flex-col items-center text-center px-2 lg:px-7 gap-3"
                >
                  <div className="w-12 h-12 rounded-full bg-[#EFE9F5] border border-[#4A235A]/10 flex items-center justify-center text-[#4A235A]">
                    <Icon className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-[14px] font-semibold text-[#1E1126]">{pillar.title}</h3>
                  <p className="text-[12.5px] leading-[1.8] text-[#6E5F77] max-w-[230px]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-14 lg:py-20 bg-[#FAF8FC] scroll-mt-20">
        <div className="max-w-3xl mx-auto px-4 md:px-8">
          <div className="text-center mb-9">
            <p className="text-[12px] font-medium text-[#7D5E26] mb-1.5">راهنمای خرید</p>
            <h2
              className="font-editorial text-[#1E1126]"
              style={{ fontSize: 'clamp(1.65rem, 2.5vw, 2.25rem)', lineHeight: 1.4 }}
            >
              پرسش‌های متداول
            </h2>
          </div>

          <div className="bg-white rounded-2xl border border-[#3A2B42]/10 divide-y divide-[#3A2B42]/8 overflow-hidden shadow-xs">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 sm:px-6 py-4.5 flex items-center justify-between gap-4 text-start hover:bg-[#FAF8FC] transition-colors"
                  >
                    <span className="text-[14px] font-medium text-[#1E1126] leading-relaxed">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#4A235A] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 text-[13.5px] leading-[1.95] text-[#5B4B64]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* VIP Club Card */}
      <section id="vip" className="pb-16 lg:pb-24 bg-[#FAF8FC]">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12">
          <div
            className="relative rounded-3xl overflow-hidden p-7 sm:p-10 lg:p-14 text-[#F8F4F0] shadow-[0_28px_60px_-24px_rgba(31,17,41,0.45)]"
            style={{
              background:
                'linear-gradient(125deg, #1F1129 0%, #4A235A 55%, #341A42 100%)',
            }}
          >
            <div className="absolute inset-0 satin-overlay pointer-events-none" />
            <div className="relative grid lg:grid-cols-12 gap-7 items-center">
              <div className="lg:col-span-7 space-y-2.5 text-center lg:text-start">
                <p className="text-[12px] font-medium text-[#E2C992]">باشگاه مشتریان ویژه متینا</p>
                <h2
                  className="font-editorial text-[#F8F4F0]"
                  style={{ fontSize: 'clamp(1.65rem, 2.8vw, 2.35rem)', lineHeight: 1.42 }}
                >
                  ۱۰٪ هدیه نخستین سفارش و دسترسی زودهنگام
                </h2>
                <p className="text-[13.5px] lg:text-[14px] text-[#CFC3D6] leading-[1.9] max-w-xl mx-auto lg:mx-0">
                  با عضویت در باشگاه متینا، پیش از رونمایی عمومی از کالکشن‌های محدود آمتیست باخبر شوید و هدیه‌ی ویژه دریافت کنید.
                </p>
              </div>

              <div className="lg:col-span-5">
                {joined ? (
                  <div className="bg-white/12 backdrop-blur-md border border-[#E2C992]/40 rounded-2xl p-5 text-center space-y-2">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#C5A059] text-[#1E1126] mx-auto">
                      <Check className="w-5 h-5" strokeWidth={2.4} />
                    </span>
                    <p className="text-[14px] font-semibold text-[#F8F4F0]">
                      عضویت شما با موفقیت ثبت شد
                    </p>
                    <p className="text-[12.5px] text-[#E2C992]">
                      کد تخفیف ۱۰٪ شما در سبد خرید:{' '}
                      <span dir="ltr" className="font-bold bg-white/15 px-2 py-0.5 rounded">
                        MATINA10
                      </span>
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleVipSubmit} className="space-y-2.5">
                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <input
                        type="text"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="شماره موبایل یا ایمیل شما"
                        className="flex-1 h-[50px] px-4 rounded-lg bg-white/12 border border-white/25 text-[#F8F4F0] placeholder:text-[#CFC3D6]/80 outline-none focus:border-[#E2C992] transition-colors"
                      />
                      <button
                        type="submit"
                        className="h-[50px] px-6 rounded-lg bg-[#F8F4F0] hover:bg-[#E2C992] text-[#1E1126] text-[14px] font-semibold shrink-0 transition-colors"
                      >
                        عضویت در باشگاه
                      </button>
                    </div>
                    <p className="text-[11.5px] text-[#CFC3D6]/80 text-center lg:text-start">
                      اطلاعات شما کاملاً محرمانه می‌ماند · امکان لغو اشتراک در هر لحظه
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
