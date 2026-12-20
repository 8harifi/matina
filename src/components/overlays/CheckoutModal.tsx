import React, { useState } from 'react';
import { X, Check, ChevronRight, Copy, CreditCard, Truck, ShieldCheck } from 'lucide-react';
import { PROVINCE_CITIES } from '../../data/locations';
import { useStore } from '../../store/StoreContext';
import type { OrderRecord } from '../../types/store';
import { formatToman, toPersianDigits } from '../../utils/persian';
import {
  validateAddress,
  validateFullName,
  validateIranMobile,
  validatePostalCode,
} from '../../utils/validation';
import { SheetShell } from './SheetShell';

export const CheckoutModal: React.FC = () => {
  const {
    activeOverlay,
    closeOverlay,
    checkoutDraft,
    setCheckoutDraft,
    cartTotals,
    placeOrder,
    openTracking,
    pushToast,
  } = useStore();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const open = activeOverlay === 'checkout';
  const provinces = Object.keys(PROVINCE_CITIES);
  const cities = PROVINCE_CITIES[checkoutDraft.province] || ['تهران'];

  const handleStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    const nameErr = validateFullName(checkoutDraft.fullName);
    const phoneErr = validateIranMobile(checkoutDraft.phone);
    const addrErr = validateAddress(checkoutDraft.address);
    const postalErr = validatePostalCode(checkoutDraft.postalCode);
    if (nameErr) nextErrors.fullName = nameErr;
    if (phoneErr) nextErrors.phone = phoneErr;
    if (addrErr) nextErrors.address = addrErr;
    if (postalErr) nextErrors.postalCode = postalErr;

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) setStep(2);
  };

  const handleConfirm = () => {
    setSubmitting(true);
    window.setTimeout(() => {
      const order = placeOrder();
      setConfirmedOrder(order);
      setSubmitting(false);
      setStep(3);
    }, 850);
  };

  const handleClose = () => {
    closeOverlay();
    if (step === 3) {
      setStep(1);
      setConfirmedOrder(null);
    }
  };

  const copyText = (text: string, label: string) => {
    navigator.clipboard?.writeText(text);
    pushToast({ type: 'success', message: `${label} کپی شد` });
  };

  return (
    <SheetShell
      open={open}
      onClose={handleClose}
      variant="bottom-or-modal"
      maxWidthClass="max-w-xl"
      ariaLabel="تکمیل و ثبت سفارش"
    >
      {/* Header */}
      <div className="px-5 py-4 border-b border-[#3A2B42]/10 flex items-center justify-between">
        <div>
          <h3 className="text-[16px] font-semibold text-[#1E1126]">
            {step === 3 ? 'سفارش شما با موفقیت ثبت شد' : 'تکمیل و ثبت سفارش'}
          </h3>
          {step < 3 && (
            <p className="num-tabular text-[11.5px] text-[#6E5F77]">
              مرحله {toPersianDigits(step)} از ۲ · پرداخت امن متینا
            </p>
          )}
        </div>
        <button
          type="button"
          aria-label="بستن"
          onClick={handleClose}
          className="w-9 h-9 rounded-full hover:bg-[#EFE9F5] flex items-center justify-center text-[#3A2B42]"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Stepper */}
      {step < 3 && (
        <div className="px-5 py-3 bg-[#F3EFF7] border-b border-[#3A2B42]/8 grid grid-cols-2 gap-3 text-[12px]">
          {[
            { id: 1, label: '۱. اطلاعات گیرنده و آدرس' },
            { id: 2, label: '۲. روش ارسال و پرداخت' },
          ].map((s) => (
            <div
              key={s.id}
              className={`flex items-center gap-2 font-medium ${
                step >= s.id ? 'text-[#4A235A]' : 'text-[#8F8098]'
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] ${
                  step > s.id
                    ? 'bg-[#2F5D50] text-white'
                    : step === s.id
                    ? 'bg-[#4A235A] text-white'
                    : 'bg-[#DFD3EA] text-[#6E5F77]'
                }`}
              >
                {step > s.id ? <Check className="w-3 h-3" /> : toPersianDigits(s.id)}
              </span>
              <span className="truncate">{s.label}</span>
            </div>
          ))}
        </div>
      )}

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-5 no-scrollbar">
        {step === 1 && (
          <form id="checkout-step-1" onSubmit={handleStep1} className="space-y-4">
            <div>
              <label className="block text-[12.5px] font-medium text-[#3A2B42] mb-1.5">
                نام و نام خانوادگی *
              </label>
              <input
                type="text"
                value={checkoutDraft.fullName}
                onChange={(e) => setCheckoutDraft((d) => ({ ...d, fullName: e.target.value }))}
                placeholder="مثال: سارا رضایی"
                className="w-full h-11 px-3.5 rounded-lg bg-[#FAF8FC] border border-[#3A2B42]/18 outline-none focus:border-[#4A235A]"
              />
              {errors.fullName && <p className="text-[11.5px] text-[#7F2B3F] mt-1">{errors.fullName}</p>}
            </div>

            <div>
              <label className="block text-[12.5px] font-medium text-[#3A2B42] mb-1.5">
                شماره موبایل *
              </label>
              <input
                type="tel"
                inputMode="numeric"
                dir="ltr"
                value={checkoutDraft.phone}
                onChange={(e) => setCheckoutDraft((d) => ({ ...d, phone: e.target.value }))}
                placeholder="09123456789"
                className="w-full h-11 px-3.5 rounded-lg bg-[#FAF8FC] border border-[#3A2B42]/18 outline-none focus:border-[#4A235A] text-start"
              />
              {errors.phone && <p className="text-[11.5px] text-[#7F2B3F] mt-1">{errors.phone}</p>}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[12.5px] font-medium text-[#3A2B42] mb-1.5">
                  استان *
                </label>
                <select
                  value={checkoutDraft.province}
                  onChange={(e) => {
                    const prov = e.target.value;
                    setCheckoutDraft((d) => ({
                      ...d,
                      province: prov,
                      city: PROVINCE_CITIES[prov]?.[0] || '',
                    }));
                  }}
                  className="w-full h-11 px-3 rounded-lg bg-[#FAF8FC] border border-[#3A2B42]/18 outline-none focus:border-[#4A235A]"
                >
                  {provinces.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[12.5px] font-medium text-[#3A2B42] mb-1.5">
                  شهر *
                </label>
                <select
                  value={checkoutDraft.city}
                  onChange={(e) => setCheckoutDraft((d) => ({ ...d, city: e.target.value }))}
                  className="w-full h-11 px-3 rounded-lg bg-[#FAF8FC] border border-[#3A2B42]/18 outline-none focus:border-[#4A235A]"
                >
                  {cities.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[12.5px] font-medium text-[#3A2B42] mb-1.5">
                آدرس دقیق پستی *
              </label>
              <textarea
                rows={3}
                value={checkoutDraft.address}
                onChange={(e) => setCheckoutDraft((d) => ({ ...d, address: e.target.value }))}
                placeholder="خیابان، کوچه، پلاک، واحد..."
                className="w-full p-3.5 rounded-lg bg-[#FAF8FC] border border-[#3A2B42]/18 outline-none focus:border-[#4A235A] resize-none"
              />
              {errors.address && <p className="text-[11.5px] text-[#7F2B3F] mt-1">{errors.address}</p>}
            </div>

            <div>
              <label className="block text-[12.5px] font-medium text-[#3A2B42] mb-1.5">
                کد پستی (اختیاری)
              </label>
              <input
                type="text"
                inputMode="numeric"
                dir="ltr"
                value={checkoutDraft.postalCode}
                onChange={(e) => setCheckoutDraft((d) => ({ ...d, postalCode: e.target.value }))}
                placeholder="1987654321"
                className="w-full h-11 px-3.5 rounded-lg bg-[#FAF8FC] border border-[#3A2B42]/18 outline-none focus:border-[#4A235A] text-start"
              />
              {errors.postalCode && (
                <p className="text-[11.5px] text-[#7F2B3F] mt-1">{errors.postalCode}</p>
              )}
            </div>
          </form>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <div>
              <p className="text-[13px] font-semibold text-[#1E1126] mb-2.5 flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#4A235A]" />
                روش ارسال
              </p>
              <div className="space-y-2.5">
                {[
                  {
                    id: 'pishtaz' as const,
                    title: 'پست پیشتاز بیمه‌شده سراسر کشور',
                    desc: 'تحویل طی ۲ تا ۴ روز کاری',
                    priceLabel: cartTotals.qualifiesFreeShipping ? 'رایگان' : '۹۵٬۰۰۰ تومان',
                  },
                  {
                    id: 'express' as const,
                    title: 'پیک اکسپرس اختصاصی (تهران)',
                    desc: 'تحویل همان‌روز یا فردا در بازه دلخواه',
                    priceLabel: cartTotals.qualifiesFreeShipping ? '۵۵٬۰۰۰ تومان' : '۱۵۰٬۰۰۰ تومان',
                  },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setCheckoutDraft((d) => ({ ...d, shippingMethod: opt.id }))}
                    className={`w-full p-3.5 rounded-xl border text-start flex items-center justify-between gap-3 transition-all ${
                      checkoutDraft.shippingMethod === opt.id
                        ? 'bg-[#EFE9F5]/70 border-[#4A235A] ring-1 ring-[#4A235A]'
                        : 'bg-white border-[#3A2B42]/14'
                    }`}
                  >
                    <div>
                      <p className="text-[13.5px] font-medium text-[#1E1126]">{opt.title}</p>
                      <p className="text-[12px] text-[#6E5F77]">{opt.desc}</p>
                    </div>
                    <span className="num-tabular text-[12.5px] font-semibold text-[#4A235A] shrink-0">
                      {opt.priceLabel}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[13px] font-semibold text-[#1E1126] mb-2.5 flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 text-[#4A235A]" />
                روش پرداخت
              </p>
              <div className="space-y-2.5">
                {[
                  {
                    id: 'online' as const,
                    title: 'پرداخت آنلاین (کلیه کارت‌های عضو شتاب)',
                    desc: 'انتقال شبیه‌سازی‌شده به درگاه امن',
                  },
                  {
                    id: 'card-to-card' as const,
                    title: 'کارت‌به‌کارت مستقیم',
                    desc: 'نمایش شماره کارت آتلیه متینا',
                  },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setCheckoutDraft((d) => ({ ...d, paymentMethod: opt.id }))}
                    className={`w-full p-3.5 rounded-xl border text-start transition-all ${
                      checkoutDraft.paymentMethod === opt.id
                        ? 'bg-[#EFE9F5]/70 border-[#4A235A] ring-1 ring-[#4A235A]'
                        : 'bg-white border-[#3A2B42]/14'
                    }`}
                  >
                    <p className="text-[13.5px] font-medium text-[#1E1126]">{opt.title}</p>
                    <p className="text-[12px] text-[#6E5F77]">{opt.desc}</p>
                  </button>
                ))}
              </div>

              {checkoutDraft.paymentMethod === 'card-to-card' && (
                <div className="mt-3 p-3.5 rounded-xl bg-[#F6F0E3] border border-[#C5A059]/40 space-y-2 text-[12.5px]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#5B4B64]">شماره کارت (متینا):</span>
                    <button
                      type="button"
                      onClick={() => copyText('6037997512345678', 'شماره کارت')}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#1E1126]"
                      dir="ltr"
                    >
                      <span>6037 9975 1234 5678</span>
                      <Copy className="w-3.5 h-3.5 text-[#7D5E26]" />
                    </button>
                  </div>
                  <p className="text-[11.5px] text-[#7D5E26]">
                    به‌نام گالری پوشاک متینا (بانک ملی) — نسخه دمو
                  </p>
                </div>
              )}
            </div>

            <div className="p-4 rounded-xl bg-[#FAF8FC] border border-[#3A2B42]/10 space-y-1.5 text-[13px]">
              <div className="flex justify-between text-[#5B4B64]">
                <span>مبلغ کالاها ({toPersianDigits(cartTotals.itemCount)} عدد)</span>
                <span className="num-tabular">{formatToman(cartTotals.subtotal)} تومان</span>
              </div>
              {cartTotals.discountAmount > 0 && (
                <div className="flex justify-between text-[#2F5D50]">
                  <span>تخفیف</span>
                  <span className="num-tabular">− {formatToman(cartTotals.discountAmount)} تومان</span>
                </div>
              )}
              {cartTotals.giftWrapFee > 0 && (
                <div className="flex justify-between text-[#5B4B64]">
                  <span>بسته‌بندی کادویی</span>
                  <span className="num-tabular">{formatToman(cartTotals.giftWrapFee)} تومان</span>
                </div>
              )}
              <div className="flex justify-between text-[#5B4B64]">
                <span>هزینه ارسال</span>
                <span className="num-tabular">
                  {cartTotals.shippingFee === 0 ? 'رایگان' : `${formatToman(cartTotals.shippingFee)} تومان`}
                </span>
              </div>
              <div className="flex justify-between items-baseline pt-2 border-t border-[#3A2B42]/10 font-semibold text-[#1E1126]">
                <span>مبلغ نهایی</span>
                <span className="num-tabular text-[19px] text-[#4A235A]">
                  {formatToman(cartTotals.total)} تومان
                </span>
              </div>
            </div>
          </div>
        )}

        {step === 3 && confirmedOrder && (
          <div className="py-6 text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-[#ECF3F0] border border-[#BDD3CA] text-[#2F5D50] flex items-center justify-center mx-auto">
              <Check className="w-8 h-8" strokeWidth={2.2} />
            </div>

            <div>
              <h4 className="font-editorial text-[26px] text-[#1E1126]">
                از انتخاب شما سپاسگزاریم
              </h4>
              <p className="text-[13.5px] text-[#5B4B64] mt-1.5 leading-relaxed">
                سفارش شما با بسته‌بندی اختصاصی متینا در حال آماده‌سازی است.
              </p>
            </div>

            <div className="bg-[#F3EFF7] border border-[#4A235A]/15 rounded-2xl p-4 inline-flex flex-col items-center gap-1 min-w-[240px]">
              <span className="text-[11.5px] text-[#6E5F77]">کد پیگیری سفارش</span>
              <button
                type="button"
                onClick={() => copyText(confirmedOrder.trackingCode, 'کد پیگیری')}
                className="inline-flex items-center gap-2 text-[22px] font-bold text-[#4A235A]"
                dir="ltr"
              >
                <span>{confirmedOrder.trackingCode}</span>
                <Copy className="w-4 h-4" />
              </button>
              <span className="num-tabular text-[12px] text-[#5B4B64]">
                مبلغ کل: {formatToman(confirmedOrder.total)} تومان
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  const code = confirmedOrder.trackingCode;
                  handleClose();
                  openTracking(code);
                }}
                className="flex-1 h-12 rounded-lg bg-[#4A235A] text-white text-[14px] font-medium hover:bg-[#381845] transition-colors"
              >
                پیگیری وضعیت سفارش
              </button>
              <button
                type="button"
                onClick={handleClose}
                className="flex-1 h-12 rounded-lg border border-[#3A2B42]/18 text-[#1E1126] text-[14px] font-medium hover:bg-[#EFE9F5] transition-colors"
              >
                بازگشت به فروشگاه
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Footer Actions */}
      {step < 3 && (
        <div className="p-4 border-t border-[#3A2B42]/10 bg-[#FAF8FC] flex items-center gap-2.5 pb-[max(1rem,env(safe-area-inset-bottom))]">
          {step === 2 && (
            <button
              type="button"
              onClick={() => setStep(1)}
              className="h-12 px-4 rounded-lg border border-[#3A2B42]/16 text-[#3A2B42] inline-flex items-center gap-1 text-[13.5px] font-medium"
            >
              <ChevronRight className="w-4 h-4" />
              <span>بازگشت</span>
            </button>
          )}

          {step === 1 ? (
            <button
              type="submit"
              form="checkout-step-1"
              className="flex-1 h-12 rounded-lg bg-[#4A235A] hover:bg-[#381845] text-white text-[14px] font-medium transition-colors"
            >
              ادامه به انتخاب ارسال و پرداخت
            </button>
          ) : (
            <button
              type="button"
              disabled={submitting}
              onClick={handleConfirm}
              className="btn-sheen flex-1 h-12 rounded-lg bg-[#4A235A] hover:bg-[#381845] disabled:opacity-70 text-white text-[14px] font-medium inline-flex items-center justify-center gap-2 transition-colors"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>
                {submitting
                  ? 'در حال ثبت سفارش...'
                  : `تأیید نهایی (${formatToman(cartTotals.total)} تومان)`}
              </span>
            </button>
          )}
        </div>
      )}
    </SheetShell>
  );
};
