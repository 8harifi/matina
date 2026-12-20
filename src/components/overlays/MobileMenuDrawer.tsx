import React from 'react';
import { X, ChevronLeft, PackageSearch, Ruler, Phone, Sparkles } from 'lucide-react';
import { CATEGORIES, FOOTER_INFO } from '../../data/catalog';
import { useStore } from '../../store/StoreContext';
import { useRouter } from '../../store/RouterContext';
import { BrandLogo } from '../layout/Header';
import { SheetShell } from './SheetShell';

export const MobileMenuDrawer: React.FC = () => {
  const { activeOverlay, closeOverlay, openTracking, openSizeGuide } = useStore();
  const { goHome, goShop, goStory } = useRouter();
  const open = activeOverlay === 'menu';

  return (
    <SheetShell
      open={open}
      onClose={closeOverlay}
      variant="drawer-start"
      maxWidthClass="max-w-[320px]"
      ariaLabel="منوی فروشگاه"
    >
      <div className="px-5 py-4 border-b border-[#3A2B42]/10 flex items-center justify-between bg-[#FAF8FC]">
        <BrandLogo compact />
        <button
          type="button"
          aria-label="بستن منو"
          onClick={closeOverlay}
          className="w-9 h-9 rounded-full hover:bg-[#EFE9F5] flex items-center justify-center text-[#3A2B42]"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-5 space-y-6 no-scrollbar">
        <div>
          <p className="text-[11.5px] font-medium text-[#7D5E26] px-2 mb-2">دسته‌بندی محصولات</p>
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => {
                closeOverlay();
                goHome();
              }}
              className="w-full px-3 py-3 rounded-xl hover:bg-[#EFE9F5] flex items-center justify-between text-[14px] font-medium text-[#1E1126]"
            >
              <span>صفحه اصلی</span>
              <ChevronLeft className="w-4 h-4 text-[#6B4C7A]" />
            </button>
            <button
              type="button"
              onClick={() => {
                closeOverlay();
                goShop('all');
              }}
              className="w-full px-3 py-3 rounded-xl bg-[#EFE9F5]/70 hover:bg-[#EFE9F5] flex items-center justify-between text-[14px] font-semibold text-[#4A235A]"
            >
              <span>فروشگاه کامل</span>
              <ChevronLeft className="w-4 h-4 text-[#4A235A]" />
            </button>
            <button
              type="button"
              onClick={() => {
                closeOverlay();
                goStory();
              }}
              className="w-full px-3 py-3 rounded-xl bg-[#1F1129] text-[#E2C992] flex items-center justify-between text-[14px] font-medium"
            >
              <span className="inline-flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                داستان متینا
              </span>
              <ChevronLeft className="w-4 h-4" />
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => {
                  closeOverlay();
                  goShop(cat.slug);
                }}
                className="w-full px-3 py-3 rounded-xl hover:bg-[#EFE9F5] flex items-center justify-between text-[14px] text-[#3A2B42]"
              >
                <span>{cat.name}</span>
                <ChevronLeft className="w-4 h-4 text-[#8E779B]" />
              </button>
            ))}
          </div>
        </div>

        <hr className="border-[#3A2B42]/10" />

        <div className="space-y-1">
          <button
            type="button"
            onClick={() => {
              closeOverlay();
              openTracking('');
            }}
            className="w-full px-3 py-3 rounded-xl hover:bg-[#EFE9F5] flex items-center gap-3 text-[13.5px] text-[#3A2B42]"
          >
            <PackageSearch className="w-4.5 h-4.5 text-[#4A235A]" />
            <span>پیگیری سفارش</span>
          </button>
          <button
            type="button"
            onClick={() => {
              closeOverlay();
              openSizeGuide('abaya');
            }}
            className="w-full px-3 py-3 rounded-xl hover:bg-[#EFE9F5] flex items-center gap-3 text-[13.5px] text-[#3A2B42]"
          >
            <Ruler className="w-4.5 h-4.5 text-[#4A235A]" />
            <span>راهنمای سایز و قد</span>
          </button>
          <a
            href={`tel:${FOOTER_INFO.phone}`}
            className="w-full px-3 py-3 rounded-xl hover:bg-[#EFE9F5] flex items-center gap-3 text-[13.5px] text-[#3A2B42]"
          >
            <Phone className="w-4.5 h-4.5 text-[#4A235A]" />
            <span className="num-tabular">پشتیبانی: {FOOTER_INFO.phoneFa}</span>
          </a>
        </div>
      </div>

      <div className="p-4 border-t border-[#3A2B42]/10 bg-[#FAF8FC] text-[11.5px] text-[#6E5F77] text-center">
        {FOOTER_INFO.workingHours}
      </div>
    </SheetShell>
  );
};
