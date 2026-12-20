import React, { useEffect, useState } from 'react';
import { X, Package, Phone, Check, Clock, AtSign } from 'lucide-react';
import { FOOTER_INFO } from '../../data/catalog';
import { useStore } from '../../store/StoreContext';
import type { OrderRecord } from '../../types/store';
import { formatToman, toEnglishDigits } from '../../utils/persian';
import { SheetShell } from './SheetShell';

const STATUS_STEPS: Array<{ key: OrderRecord['status']; label: string }> = [
  { key: 'placed', label: 'ثبت سفارش' },
  { key: 'preparing', label: 'آماده‌سازی و بسته‌بندی لوکس' },
  { key: 'shipped', label: 'تحویل به پیک / پست' },
  { key: 'delivered', label: 'تحویل شده' },
];

export const TrackingSupportModal: React.FC = () => {
  const { activeOverlay, closeOverlay, orders, trackingInitialCode } = useStore();
  const [tab, setTab] = useState<'track' | 'support'>('track');
  const [codeInput, setCodeInput] = useState('');
  const [found, setFound] = useState<OrderRecord | null>(null);
  const [searched, setSearched] = useState(false);

  const open = activeOverlay === 'tracking';

  useEffect(() => {
    if (open) {
      setTab('track');
      if (trackingInitialCode) {
        setCodeInput(trackingInitialCode);
        const match = orders.find(
          (o) => o.trackingCode.toUpperCase() === trackingInitialCode.toUpperCase()
        );
        setFound(match || null);
        setSearched(true);
      } else {
        setFound(null);
        setSearched(false);
      }
    }
  }, [open, trackingInitialCode, orders]);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = toEnglishDigits(codeInput).trim().toUpperCase();
    const match = orders.find((o) => o.trackingCode.toUpperCase() === cleaned);
    setFound(match || null);
    setSearched(true);
  };

  const activeIdx = found ? STATUS_STEPS.findIndex((s) => s.key === found.status) : -1;

  return (
    <SheetShell
      open={open}
      onClose={closeOverlay}
      variant="bottom-or-modal"
      maxWidthClass="max-w-lg"
      ariaLabel="پیگیری سفارش و پشتیبانی"
    >
      <div className="px-5 py-4 border-b border-[#3A2B42]/10 flex items-center justify-between">
        <h3 className="text-[16px] font-semibold text-[#1E1126]">پیگیری سفارش و پشتیبانی</h3>
        <button
          type="button"
          aria-label="بستن"
          onClick={closeOverlay}
          className="w-9 h-9 rounded-full hover:bg-[#EFE9F5] flex items-center justify-center text-[#3A2B42]"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="px-5 pt-3 flex gap-2 border-b border-[#3A2B42]/8">
        {[
          { id: 'track' as const, label: 'پیگیری سفارش' },
          { id: 'support' as const, label: 'پشتیبانی سریع' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`pb-3 px-2 text-[13.5px] font-medium border-b-2 transition-colors ${
              tab === t.id
                ? 'border-[#4A235A] text-[#4A235A]'
                : 'border-transparent text-[#6E5F77]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-5 no-scrollbar">
        {tab === 'track' ? (
          <>
            <form onSubmit={handleLookup} className="flex gap-2">
              <input
                type="text"
                dir="ltr"
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value)}
                placeholder="MTN-48215"
                className="flex-1 h-11 px-3.5 rounded-lg bg-[#FAF8FC] border border-[#3A2B42]/18 outline-none focus:border-[#4A235A] uppercase"
              />
              <button
                type="submit"
                className="h-11 px-5 rounded-lg bg-[#4A235A] text-white text-[13.5px] font-medium"
              >
                استعلام
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-2 text-[12px]">
              <span className="text-[#6E5F77]">کدهای نمونه:</span>
              {orders.slice(0, 3).map((o) => (
                <button
                  key={o.trackingCode}
                  type="button"
                  dir="ltr"
                  onClick={() => {
                    setCodeInput(o.trackingCode);
                    setFound(o);
                    setSearched(true);
                  }}
                  className="px-2.5 py-1 rounded-full bg-[#EFE9F5] text-[#4A235A] font-medium"
                >
                  {o.trackingCode}
                </button>
              ))}
            </div>

            {searched && !found && (
              <p className="text-[13px] text-[#7F2B3F] bg-[#F7ECEF] rounded-xl p-3.5">
                سفارشی با این کد پیگیری یافت نشد. لطفاً کد را بررسی کنید.
              </p>
            )}

            {found && (
              <div className="bg-[#FAF8FC] border border-[#3A2B42]/10 rounded-2xl p-4 space-y-4">
                <div className="flex items-center justify-between text-[13px]">
                  <span className="font-semibold text-[#1E1126] inline-flex items-center gap-1.5">
                    <Package className="w-4 h-4 text-[#4A235A]" />
                    <span dir="ltr">{found.trackingCode}</span>
                  </span>
                  <span className="text-[#6E5F77]">{found.createdAt}</span>
                </div>

                <div className="space-y-3">
                  {STATUS_STEPS.map((st, idx) => {
                    const done = idx <= activeIdx;
                    return (
                      <div key={st.key} className="flex items-center gap-3 text-[13px]">
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                            done
                              ? 'bg-[#2F5D50] text-white'
                              : 'bg-[#EFE9F5] text-[#8F8098]'
                          }`}
                        >
                          {done ? <Check className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                        </span>
                        <span className={done ? 'font-medium text-[#1E1126]' : 'text-[#8F8098]'}>
                          {st.label}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-3 border-t border-[#3A2B42]/10 flex justify-between text-[13px]">
                  <span className="text-[#5B4B64]">مبلغ سفارش</span>
                  <span className="num-tabular font-semibold text-[#4A235A]">
                    {formatToman(found.total)} تومان
                  </span>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="space-y-4">
            <p className="text-[13.5px] leading-[1.9] text-[#5B4B64]">
              مشاوران متینا حجاب در اینستاگرام، ایتا و بله برای راهنمایی انتخاب سایز، پارچه و ثبت سفارش در کنار شما هستند.
            </p>
            <div className="space-y-2.5">
              <a
                href="https://www.instagram.com/matina.hijab/"
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-between p-3.5 rounded-xl bg-[#FAF8FC] border border-[#3A2B42]/12 hover:border-[#4A235A] transition-colors"
              >
                <span className="inline-flex items-center gap-2.5 text-[13.5px] font-medium text-[#1E1126]">
                  <AtSign className="w-4 h-4 text-[#4A235A]" />
                  دایرکت اینستاگرام
                </span>
                <span dir="ltr" className="text-[13px] text-[#4A235A]">
                  {FOOTER_INFO.instagram}
                </span>
              </a>
              <a
                href="https://eitaa.com/matina_hijab"
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-between p-3.5 rounded-xl bg-[#FAF8FC] border border-[#3A2B42]/12 hover:border-[#4A235A] transition-colors"
              >
                <span className="inline-flex items-center gap-2.5 text-[13.5px] font-medium text-[#1E1126]">
                  <Phone className="w-4 h-4 text-[#4A235A]" />
                  پیام‌رسان ایتا
                </span>
                <span dir="ltr" className="text-[13px] text-[#4A235A]">
                  eitaa.com/matina_hijab
                </span>
              </a>
            </div>
          </div>
        )}
      </div>
    </SheetShell>
  );
};
