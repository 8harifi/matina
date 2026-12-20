import React, { useEffect, useMemo, useState } from 'react';
import { X, Check } from 'lucide-react';
import { CATEGORIES, COLOR_PALETTE_SWATCHES, FABRIC_FILTERS } from '../../data/catalog';
import { DEFAULT_FILTERS, MAX_CATALOG_PRICE, useStore } from '../../store/StoreContext';
import type { FilterState } from '../../types/store';
import { formatToman, toPersianDigits } from '../../utils/persian';
import { SheetShell } from './SheetShell';

export const FilterSheet: React.FC = () => {
  const { activeOverlay, closeOverlay, filters, setFilters, products } = useStore();
  const [draft, setDraft] = useState<FilterState>(filters);

  const open = activeOverlay === 'filter';

  useEffect(() => {
    if (open) setDraft(filters);
  }, [open, filters]);

  const previewCount = useMemo(() => {
    return products.filter((p) => {
      if (draft.category !== 'all' && p.categorySlug !== draft.category) return false;
      if (
        draft.colorFamilies.length > 0 &&
        !p.colors.some((c) => draft.colorFamilies.includes(c.family))
      ) {
        return false;
      }
      if (draft.fabricGroups.length > 0 && !draft.fabricGroups.includes(p.fabricGroup)) {
        return false;
      }
      if (p.price > draft.maxPrice) return false;
      if (draft.inStockOnly && p.stock <= 0) return false;
      if (draft.onSaleOnly && !p.compareAtPrice) return false;
      if (draft.newOnly && p.badge !== 'جدید') return false;
      return true;
    }).length;
  }, [products, draft]);

  const apply = () => {
    setFilters(draft);
    closeOverlay();
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <SheetShell
      open={open}
      onClose={closeOverlay}
      variant="drawer-start"
      maxWidthClass="max-w-[380px]"
      ariaLabel="فیلتر محصولات"
    >
      <div className="px-5 py-4 border-b border-[#3A2B42]/10 flex items-center justify-between">
        <h3 className="text-[16px] font-semibold text-[#1E1126]">فیلتر و پالایش آثار</h3>
        <button
          type="button"
          aria-label="بستن"
          onClick={closeOverlay}
          className="w-9 h-9 rounded-full hover:bg-[#EFE9F5] flex items-center justify-center text-[#3A2B42]"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6 no-scrollbar">
        {/* Categories */}
        <div>
          <p className="text-[13.5px] font-semibold text-[#1E1126] mb-3">دسته‌بندی</p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setDraft((d) => ({ ...d, category: 'all' }))}
              className={`px-3.5 py-2 rounded-full text-[12.5px] border transition-colors ${
                draft.category === 'all'
                  ? 'bg-[#4A235A] border-[#4A235A] text-white font-medium'
                  : 'bg-[#FAF8FC] border-[#3A2B42]/14 text-[#3A2B42]'
              }`}
            >
              همه
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setDraft((d) => ({ ...d, category: cat.slug }))}
                className={`px-3.5 py-2 rounded-full text-[12.5px] border transition-colors ${
                  draft.category === cat.slug
                    ? 'bg-[#4A235A] border-[#4A235A] text-white font-medium'
                    : 'bg-[#FAF8FC] border-[#3A2B42]/14 text-[#3A2B42]'
                }`}
              >
                {cat.shortName}
              </button>
            ))}
          </div>
        </div>

        {/* Colors */}
        <div>
          <p className="text-[13.5px] font-semibold text-[#1E1126] mb-3">خانواده رنگ</p>
          <div className="grid grid-cols-2 gap-2.5">
            {COLOR_PALETTE_SWATCHES.map((swatch) => {
              const selected = draft.colorFamilies.includes(swatch.family);
              const isLight = swatch.family === 'ivory' || swatch.family === 'champagne';
              return (
                <button
                  key={swatch.family}
                  type="button"
                  onClick={() =>
                    setDraft((d) => ({
                      ...d,
                      colorFamilies: selected
                        ? d.colorFamilies.filter((c) => c !== swatch.family)
                        : [...d.colorFamilies, swatch.family],
                    }))
                  }
                  className={`flex items-center gap-2 p-2.5 rounded-xl border text-[12.5px] transition-all ${
                    selected
                      ? 'bg-[#EFE9F5] border-[#4A235A] text-[#1E1126] font-medium'
                      : 'bg-white border-[#3A2B42]/12 text-[#3A2B42]'
                  }`}
                >
                  <span
                    className="w-6 h-6 rounded-full border border-black/15 flex items-center justify-center shrink-0"
                    style={{ backgroundColor: swatch.hex }}
                  >
                    {selected && (
                      <Check
                        className={`w-3.5 h-3.5 ${isLight ? 'text-[#1E1126]' : 'text-white'}`}
                        strokeWidth={2.5}
                      />
                    )}
                  </span>
                  <span className="truncate">{swatch.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Fabrics */}
        <div>
          <p className="text-[13.5px] font-semibold text-[#1E1126] mb-3">جنس پارچه</p>
          <div className="flex flex-wrap gap-2">
            {FABRIC_FILTERS.filter((f) => f.group !== 'all').map((fab) => {
              const selected = draft.fabricGroups.includes(fab.group as never);
              return (
                <button
                  key={fab.group}
                  type="button"
                  onClick={() =>
                    setDraft((d) => ({
                      ...d,
                      fabricGroups: selected
                        ? d.fabricGroups.filter((g) => g !== fab.group)
                        : [...d.fabricGroups, fab.group as never],
                    }))
                  }
                  className={`px-3.5 py-2 rounded-full text-[12.5px] border transition-colors ${
                    selected
                      ? 'bg-[#4A235A] border-[#4A235A] text-white font-medium'
                      : 'bg-[#FAF8FC] border-[#3A2B42]/14 text-[#3A2B42]'
                  }`}
                >
                  {fab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Price Slider */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="text-[13.5px] font-semibold text-[#1E1126]">سقف قیمت</p>
            <span className="num-tabular text-[13px] font-semibold text-[#4A235A]">
              تا {formatToman(draft.maxPrice)} تومان
            </span>
          </div>
          <input
            type="range"
            min={700000}
            max={MAX_CATALOG_PRICE}
            step={100000}
            value={draft.maxPrice}
            onChange={(e) => setDraft((d) => ({ ...d, maxPrice: Number(e.target.value) }))}
            className="w-full plum-range cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-[#6E5F77] num-tabular mt-1">
            <span>۷۰۰ هزار</span>
            <span>۷ میلیون تومان</span>
          </div>
        </div>

        {/* Quick Toggles */}
        <div className="space-y-3 pt-2 border-t border-[#3A2B42]/10">
          {[
            { key: 'inStockOnly' as const, label: 'فقط کالاهای موجود' },
            { key: 'onSaleOnly' as const, label: 'فقط کالاهای تخفیف‌دار' },
            { key: 'newOnly' as const, label: 'فقط آثار جدید کالکشن' },
          ].map((toggle) => (
            <label
              key={toggle.key}
              className="flex items-center justify-between cursor-pointer py-1"
            >
              <span className="text-[13.5px] text-[#3A2B42]">{toggle.label}</span>
              <input
                type="checkbox"
                checked={draft[toggle.key]}
                onChange={(e) => setDraft((d) => ({ ...d, [toggle.key]: e.target.checked }))}
                className="w-4.5 h-4.5 accent-[#4A235A] rounded"
              />
            </label>
          ))}
        </div>
      </div>

      {/* Sticky Footer */}
      <div className="p-4 border-t border-[#3A2B42]/10 bg-[#FAF8FC] flex items-center gap-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <button
          type="button"
          onClick={() => setDraft(DEFAULT_FILTERS)}
          className="h-12 px-4 rounded-lg text-[13px] font-medium text-[#5B4B64] hover:bg-[#EFE9F5] transition-colors"
        >
          پاک کردن
        </button>
        <button
          type="button"
          onClick={apply}
          className="flex-1 h-12 rounded-lg bg-[#4A235A] hover:bg-[#381845] text-white text-[14px] font-medium transition-colors"
        >
          مشاهده {toPersianDigits(previewCount)} محصول
        </button>
      </div>
    </SheetShell>
  );
};
