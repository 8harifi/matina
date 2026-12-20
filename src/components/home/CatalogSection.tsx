import React, { useMemo } from 'react';
import { LayoutGroup, motion } from 'framer-motion';
import { SlidersHorizontal, X, RotateCcw, ArrowUpDown, ChevronDown } from 'lucide-react';
import { CATEGORIES, COLOR_PALETTE_SWATCHES, FABRIC_FILTERS } from '../../data/catalog';
import { DEFAULT_FILTERS, MAX_CATALOG_PRICE, useStore } from '../../store/StoreContext';
import { SPRING } from '../../lib/motion';
import type { SortOption } from '../../types/store';
import { normalizePersian, toPersianDigits } from '../../utils/persian';
import { ProductCard } from '../catalog/ProductCard';
import { EditorialReveal } from '../motion/EditorialReveal';

export const CatalogSection: React.FC = () => {
  const { products, filters, setFilters, resetFilters, openOverlay } = useStore();

  const filteredProducts = useMemo(() => {
    const q = normalizePersian(filters.searchQuery);

    const list = products.filter((p) => {
      if (filters.category !== 'all' && p.categorySlug !== filters.category) return false;
      if (
        filters.colorFamilies.length > 0 &&
        !p.colors.some((c) => filters.colorFamilies.includes(c.family))
      ) {
        return false;
      }
      if (
        filters.fabricGroups.length > 0 &&
        !filters.fabricGroups.includes(p.fabricGroup)
      ) {
        return false;
      }
      if (p.price > filters.maxPrice) return false;
      if (filters.inStockOnly && p.stock <= 0) return false;
      if (filters.onSaleOnly && !p.compareAtPrice) return false;
      if (filters.newOnly && p.badge !== 'جدید') return false;
      if (q) {
        const hay = normalizePersian(
          `${p.title} ${p.subtitle} ${p.fabric} ${p.description} ${p.tags.join(' ')} ${p.colors
            .map((c) => c.name)
            .join(' ')}`
        );
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (filters.sort === 'price-asc') return a.price - b.price;
      if (filters.sort === 'price-desc') return b.price - a.price;
      if (filters.sort === 'newest') return b.createdAt.localeCompare(a.createdAt);
      return b.popularity - a.popularity;
    });
  }, [products, filters]);

  const activeFilterCount =
    filters.colorFamilies.length +
    filters.fabricGroups.length +
    (filters.maxPrice < MAX_CATALOG_PRICE ? 1 : 0) +
    (filters.inStockOnly ? 1 : 0) +
    (filters.onSaleOnly ? 1 : 0) +
    (filters.newOnly ? 1 : 0) +
    (filters.searchQuery ? 1 : 0);

  const hasAnyFilter = activeFilterCount > 0 || filters.category !== 'all';

  return (
    <section id="catalog" className="py-14 lg:py-22 bg-[#FAF8FC] scroll-mt-20">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12">
        {/* Heading + Filter/Sort Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-[12px] font-medium text-[#7D5E26] mb-1.5">منتخب بوتیک متینا</p>
            <EditorialReveal
              as="h2"
              className="font-editorial text-[#1E1126]"
              style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.55rem)', lineHeight: 1.44 }}
            >
              آثار پرفروش و کالکشن فصل
            </EditorialReveal>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => openOverlay('filter')}
              className="h-11 px-4 rounded-lg bg-white border border-[#3A2B42]/16 hover:border-[#4A235A] text-[13px] font-medium text-[#1E1126] inline-flex items-center gap-2 shadow-xs transition-colors"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#4A235A]" strokeWidth={1.7} />
              <span>فیلترها</span>
              {activeFilterCount > 0 && (
                <span className="num-tabular w-5 h-5 rounded-full bg-[#4A235A] text-white text-[11px] flex items-center justify-center">
                  {toPersianDigits(activeFilterCount)}
                </span>
              )}
            </button>

            <div className="relative flex-1 md:flex-none">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#6E5F77] pointer-events-none absolute top-1/2 -translate-y-1/2 start-3" />
              <select
                aria-label="مرتب‌سازی محصولات"
                value={filters.sort}
                onChange={(e) => setFilters((prev) => ({ ...prev, sort: e.target.value as SortOption }))}
                className="appearance-none w-full md:w-[175px] h-11 ps-9 pe-8 rounded-lg bg-white border border-[#3A2B42]/16 hover:border-[#4A235A] text-[13px] font-medium text-[#1E1126] outline-none cursor-pointer shadow-xs"
              >
                <option value="popular">محبوب‌ترین</option>
                <option value="newest">جدیدترین</option>
                <option value="price-asc">ارزان‌ترین</option>
                <option value="price-desc">گران‌ترین</option>
              </select>
              <ChevronDown className="w-4 h-4 text-[#6E5F77] pointer-events-none absolute top-1/2 -translate-y-1/2 end-2.5" />
            </div>
          </div>
        </div>

        {/* Category Underline Tabs with Shared layoutId Slide */}
        <LayoutGroup id="catalog-category-tabs">
          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar border-b border-[#3A2B42]/10 mb-6 -mx-4 px-4 lg:mx-0 lg:px-0">
            <button
              type="button"
              onClick={() => setFilters((prev) => ({ ...prev, category: 'all' }))}
              className={`relative shrink-0 py-3.5 text-[13.5px] lg:text-[14px] whitespace-nowrap transition-colors ${
                filters.category === 'all'
                  ? 'text-[#4A235A] font-semibold'
                  : 'text-[#5B4B64] hover:text-[#1E1126]'
              }`}
            >
              همه آثار
              {filters.category === 'all' && (
                <motion.span
                  layoutId="matina-catalog-tab-indicator"
                  transition={SPRING.tab}
                  className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px] rounded-full bg-gradient-to-l from-[#4A235A] via-[#6B4C7A] to-[#C5A059]"
                />
              )}
            </button>

            {CATEGORIES.map((cat) => {
              const active = filters.category === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setFilters((prev) => ({ ...prev, category: cat.slug }))}
                  className={`relative shrink-0 py-3.5 text-[13.5px] lg:text-[14px] whitespace-nowrap transition-colors ${
                    active ? 'text-[#4A235A] font-semibold' : 'text-[#5B4B64] hover:text-[#1E1126]'
                  }`}
                >
                  {cat.shortName}
                  {active && (
                    <motion.span
                      layoutId="matina-catalog-tab-indicator"
                      transition={SPRING.tab}
                      className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px] rounded-full bg-gradient-to-l from-[#4A235A] via-[#6B4C7A] to-[#C5A059]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        {/* Active Filter Chips + Count */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-7 min-h-[32px]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="num-tabular text-[12.5px] text-[#6E5F77]">
              نمایش {toPersianDigits(filteredProducts.length)} محصول
            </span>

            {filters.searchQuery && (
              <button
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, searchQuery: '' }))}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFE9F5] text-[#4A235A] text-[12px] font-medium"
              >
                <span>جستجو: {filters.searchQuery}</span>
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            {filters.colorFamilies.map((cf) => {
              const info = COLOR_PALETTE_SWATCHES.find((s) => s.family === cf);
              return (
                <button
                  key={cf}
                  type="button"
                  onClick={() =>
                    setFilters((prev) => ({
                      ...prev,
                      colorFamilies: prev.colorFamilies.filter((c) => c !== cf),
                    }))
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFE9F5] text-[#4A235A] text-[12px] font-medium"
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full border border-black/15"
                    style={{ backgroundColor: info?.hex }}
                  />
                  <span>{info?.label}</span>
                  <X className="w-3.5 h-3.5" />
                </button>
              );
            })}

            {filters.fabricGroups.map((fg) => {
              const info = FABRIC_FILTERS.find((f) => f.group === fg);
              return (
                <button
                  key={fg}
                  type="button"
                  onClick={() =>
                    setFilters((prev) => ({
                      ...prev,
                      fabricGroups: prev.fabricGroups.filter((g) => g !== fg),
                    }))
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFE9F5] text-[#4A235A] text-[12px] font-medium"
                >
                  <span>{info?.label}</span>
                  <X className="w-3.5 h-3.5" />
                </button>
              );
            })}

            {filters.onSaleOnly && (
              <button
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, onSaleOnly: false }))}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7ECEF] text-[#7F2B3F] text-[12px] font-medium"
              >
                <span>تخفیف‌دار</span>
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            {filters.newOnly && (
              <button
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, newOnly: false }))}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFE9F5] text-[#4A235A] text-[12px] font-medium"
              >
                <span>فقط جدیدها</span>
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {hasAnyFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#7F2B3F] hover:text-[#4A235A] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>پاک‌سازی همه فیلترها</span>
            </button>
          )}
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-3.5 sm:gap-x-5 lg:gap-x-6 gap-y-7 sm:gap-y-10">
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        ) : (
          <div className="bg-white border border-[#3A2B42]/10 rounded-3xl py-16 px-6 text-center max-w-lg mx-auto">
            <p className="font-editorial text-[24px] text-[#1E1126] mb-2">
              محصولی با این مشخصات پیدا نشد
            </p>
            <p className="text-[13.5px] text-[#6E5F77] mb-6">
              فیلترهای انتخابی را تغییر دهید یا تمام آثار کالکشن آمتیست را مشاهده کنید.
            </p>
            <button
              type="button"
              onClick={() => setFilters(DEFAULT_FILTERS)}
              className="h-11 px-6 rounded-md bg-[#4A235A] text-white text-[13.5px] font-medium hover:bg-[#381845] transition-colors"
            >
              نمایش همه محصولات
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
