import React, { useEffect, useMemo, useState } from 'react';
import { LayoutGroup, motion } from 'framer-motion';
import {
  Search,
  X,
  SlidersHorizontal,
  RotateCcw,
  Check,
  LayoutGrid,
  Grid3X3,
  Star,
  ArrowUpDown,
  ChevronDown,
  Sparkles,
} from 'lucide-react';
import { CATEGORIES, COLOR_PALETTE_SWATCHES, FABRIC_FILTERS } from '../data/catalog';
import { MAX_CATALOG_PRICE, useStore } from '../store/StoreContext';
import { useRouter } from '../store/RouterContext';
import type { CategorySlug, ColorFamily, FabricGroup, SortOption } from '../types/store';
import { SPRING } from '../lib/motion';
import { formatToman, normalizePersian, toPersianDigits } from '../utils/persian';
import { ProductCard } from '../components/catalog/ProductCard';
import { EditorialReveal } from '../components/motion/EditorialReveal';
import { AmethystSilkAura } from '../components/motion/AmethystSilkAura';

const QUICK_SEARCH_CHIPS = ['عبا', 'صنم', 'الورا', 'ژاکارد', 'وست', 'پاپیون', 'سوزن‌دوزی', 'فوتر'];
const SIZE_OPTIONS = ['فری‌سایز', 'قد ۱۳۵', 'قد ۱۴۰', 'قد ۱۴۵', 'سایز ۱', 'سایز ۲', 'سایز ۳'];

type AdvancedSort = SortOption | 'rating';

export const ShopPage: React.FC = () => {
  const { products, resetFilters, openOverlay, filters } = useStore();
  const { route } = useRouter();

  const initialCat = route.page === 'shop' && route.category ? route.category : 'all';

  const [category, setCategory] = useState<CategorySlug | 'all'>(initialCat);
  const [searchQuery, setSearchQuery] = useState(filters.searchQuery || '');
  const [colorFamilies, setColorFamilies] = useState<ColorFamily[]>([]);
  const [fabricGroups, setFabricGroups] = useState<FabricGroup[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(MAX_CATALOG_PRICE);
  const [minRating, setMinRating] = useState<number>(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [onSaleOnly, setOnSaleOnly] = useState(false);
  const [newOnly, setNewOnly] = useState(false);
  const [limitedOnly, setLimitedOnly] = useState(false);
  const [sort, setSort] = useState<AdvancedSort>('popular');
  const [cols, setCols] = useState<3 | 4>(3);

  useEffect(() => {
    if (route.page === 'shop' && route.category) {
      setCategory(route.category);
    }
  }, [route]);

  const clearAll = () => {
    setCategory('all');
    setSearchQuery('');
    setColorFamilies([]);
    setFabricGroups([]);
    setSelectedSizes([]);
    setMinPrice(0);
    setMaxPrice(MAX_CATALOG_PRICE);
    setMinRating(0);
    setInStockOnly(false);
    setOnSaleOnly(false);
    setNewOnly(false);
    setLimitedOnly(false);
    setSort('popular');
    resetFilters();
  };

  const toggleArr = <T,>(arr: T[], item: T): T[] =>
    arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item];

  const results = useMemo(() => {
    const q = normalizePersian(searchQuery);
    const list = products.filter((p) => {
      if (category !== 'all' && p.categorySlug !== category) return false;
      if (colorFamilies.length > 0 && !p.colors.some((c) => colorFamilies.includes(c.family))) {
        return false;
      }
      if (fabricGroups.length > 0 && !fabricGroups.includes(p.fabricGroup)) return false;
      if (
        selectedSizes.length > 0 &&
        !p.sizes.some((s) => selectedSizes.some((sel) => s.includes(sel)))
      ) {
        return false;
      }
      if (p.price < minPrice || p.price > maxPrice) return false;
      if (minRating > 0 && p.rating < minRating) return false;
      if (inStockOnly && p.stock <= 0) return false;
      if (onSaleOnly && !p.compareAtPrice) return false;
      if (newOnly && p.badge !== 'جدید') return false;
      if (limitedOnly && p.badge !== 'محدود') return false;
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
      if (sort === 'price-asc') return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      if (sort === 'newest') return b.createdAt.localeCompare(a.createdAt);
      if (sort === 'rating') return b.rating - a.rating || b.reviewCount - a.reviewCount;
      return b.popularity - a.popularity;
    });
  }, [
    products,
    category,
    searchQuery,
    colorFamilies,
    fabricGroups,
    selectedSizes,
    minPrice,
    maxPrice,
    minRating,
    inStockOnly,
    onSaleOnly,
    newOnly,
    limitedOnly,
    sort,
  ]);

  const activeCount =
    (category !== 'all' ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0) +
    colorFamilies.length +
    fabricGroups.length +
    selectedSizes.length +
    (minPrice > 0 || maxPrice < MAX_CATALOG_PRICE ? 1 : 0) +
    (minRating > 0 ? 1 : 0) +
    (inStockOnly ? 1 : 0) +
    (onSaleOnly ? 1 : 0) +
    (newOnly ? 1 : 0) +
    (limitedOnly ? 1 : 0);

  return (
    <div className="min-h-screen bg-[#FAF8FC]">
      {/* Luxury Shop Hero Header */}
      <section className="relative overflow-hidden bg-[#1F1129] text-[#F8F4F0] py-12 lg:py-16 border-b border-[#C5A059]/25">
        <AmethystSilkAura variant="dark" intensity={0.7} />
        <div className="relative z-10 max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-[#E2C992]/30 text-[#E2C992] text-[11.5px] font-medium mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>بوتیک آنلاین متینا</span>
              </div>
              <EditorialReveal
                as="h1"
                mode="mount"
                className="font-editorial text-[#F8F4F0]"
                style={{ fontSize: 'clamp(2rem, 3.6vw, 3.1rem)', lineHeight: 1.38 }}
              >
                فروشگاه و آرشیو کالکشن
              </EditorialReveal>
              <p className="text-[14px] text-[#CFC3D6] mt-2 max-w-xl leading-[1.85]">
                تمامی شال‌های ابریشمی، عباهای مجلسی، مانتوهای مزونی و اکسسوری‌های مرواریدی با فیلتر پیشرفته رنگ، پارچه، سایز و محدوده قیمت.
              </p>
            </div>

            {/* Integrated Advanced Search Box */}
            <div className="w-full lg:w-[420px] space-y-2.5">
              <div className="relative">
                <Search className="w-4.5 h-4.5 text-[#E2C992] absolute top-1/2 -translate-y-1/2 start-4" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="جستجوی پیشرفته نام، جنس پارچه، رنگ یا تگ..."
                  className="w-full h-12 ps-11 pe-10 rounded-xl bg-white/12 backdrop-blur-md border border-white/25 text-[#F8F4F0] placeholder:text-[#CFC3D6]/75 outline-none focus:border-[#E2C992] transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="پاک کردن جستجو"
                    onClick={() => setSearchQuery('')}
                    className="absolute top-1/2 -translate-y-1/2 end-3 text-white/60 hover:text-white p-1"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <div className="flex items-center flex-wrap gap-1.5">
                <span className="text-[11px] text-[#CFC3D6]/80 shrink-0">سریع:</span>
                {QUICK_SEARCH_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setSearchQuery(chip === searchQuery ? '' : chip)}
                    className={`shrink-0 px-2.5 py-1 rounded-full text-[11px] border transition-colors ${
                      searchQuery === chip
                        ? 'bg-[#E2C992] border-[#E2C992] text-[#1E1126] font-semibold'
                        : 'bg-white/8 border-white/18 text-[#F8F4F0]/90 hover:border-[#E2C992]/60'
                    }`}
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 py-8 lg:py-12">
        {/* Category Quick Pills */}
        <LayoutGroup id="shop-page-category-tabs">
          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar border-b border-[#3A2B42]/10 mb-7 -mx-4 px-4 lg:mx-0 lg:px-0">
            <button
              type="button"
              onClick={() => setCategory('all')}
              className={`relative shrink-0 py-3 text-[14px] whitespace-nowrap transition-colors ${
                category === 'all' ? 'text-[#4A235A] font-semibold' : 'text-[#5B4B64]'
              }`}
            >
              همه محصولات ({toPersianDigits(products.length)})
              {category === 'all' && (
                <motion.span
                  layoutId="shop-page-tab-line"
                  transition={SPRING.tab}
                  className="absolute bottom-0 inset-x-0 h-[2px] rounded-full bg-gradient-to-l from-[#4A235A] via-[#6B4C7A] to-[#C5A059]"
                />
              )}
            </button>
            {CATEGORIES.map((cat) => {
              const active = category === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setCategory(cat.slug)}
                  className={`relative shrink-0 py-3 text-[14px] whitespace-nowrap transition-colors ${
                    active ? 'text-[#4A235A] font-semibold' : 'text-[#5B4B64] hover:text-[#1E1126]'
                  }`}
                >
                  {cat.shortName}
                  {active && (
                    <motion.span
                      layoutId="shop-page-tab-line"
                      transition={SPRING.tab}
                      className="absolute bottom-0 inset-x-0 h-[2px] rounded-full bg-gradient-to-l from-[#4A235A] via-[#6B4C7A] to-[#C5A059]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Sticky Sidebar Filter Panel */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-[96px] bg-white rounded-2xl border border-[#3A2B42]/10 shadow-xs p-5 space-y-6 max-h-[calc(100vh-116px)] overflow-y-auto no-scrollbar">
            <div className="flex items-center justify-between pb-3 border-b border-[#3A2B42]/10">
              <h2 className="text-[15px] font-semibold text-[#1E1126] inline-flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#4A235A]" />
                فیلترهای پیشرفته
              </h2>
              {activeCount > 0 && (
                <button
                  type="button"
                  onClick={clearAll}
                  className="text-[12px] font-medium text-[#7F2B3F] hover:underline"
                >
                  پاک‌سازی ({toPersianDigits(activeCount)})
                </button>
              )}
            </div>

            {/* Colors */}
            <div>
              <p className="text-[13px] font-semibold text-[#1E1126] mb-3">خانواده رنگ</p>
              <div className="grid grid-cols-1 gap-2">
                {COLOR_PALETTE_SWATCHES.map((sw) => {
                  const selected = colorFamilies.includes(sw.family);
                  const isLight = sw.family === 'ivory' || sw.family === 'champagne';
                  return (
                    <button
                      key={sw.family}
                      type="button"
                      onClick={() => setColorFamilies((prev) => toggleArr(prev, sw.family))}
                      className={`flex items-center gap-2.5 px-3 py-2 rounded-xl border text-[12.5px] transition-all text-start ${
                        selected
                          ? 'bg-[#EFE9F5] border-[#4A235A] text-[#1E1126] font-medium'
                          : 'bg-[#FAF8FC] border-transparent hover:border-[#3A2B42]/15 text-[#3A2B42]'
                      }`}
                    >
                      <span
                        className="w-5 h-5 rounded-full border border-black/15 flex items-center justify-center shrink-0"
                        style={{ backgroundColor: sw.hex }}
                      >
                        {selected && (
                          <Check
                            className={`w-3 h-3 ${isLight ? 'text-[#1E1126]' : 'text-white'}`}
                            strokeWidth={2.8}
                          />
                        )}
                      </span>
                      <span>{sw.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Fabrics */}
            <div>
              <p className="text-[13px] font-semibold text-[#1E1126] mb-3">جنس پارچه</p>
              <div className="flex flex-wrap gap-1.5">
                {FABRIC_FILTERS.filter((f) => f.group !== 'all').map((fab) => {
                  const g = fab.group as FabricGroup;
                  const selected = fabricGroups.includes(g);
                  return (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setFabricGroups((prev) => toggleArr(prev, g))}
                      className={`px-3 py-1.5 rounded-full text-[12px] border transition-colors ${
                        selected
                          ? 'bg-[#4A235A] border-[#4A235A] text-white font-medium'
                          : 'bg-[#FAF8FC] border-[#3A2B42]/12 text-[#3A2B42] hover:border-[#4A235A]/50'
                      }`}
                    >
                      {fab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Filter */}
            <div>
              <p className="text-[13px] font-semibold text-[#1E1126] mb-3">سایز و قد</p>
              <div className="flex flex-wrap gap-1.5">
                {SIZE_OPTIONS.map((sz) => {
                  const selected = selectedSizes.includes(sz);
                  return (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSizes((prev) => toggleArr(prev, sz))}
                      className={`px-3 py-1.5 rounded-lg text-[12px] border transition-colors ${
                        selected
                          ? 'bg-[#4A235A] border-[#4A235A] text-white font-medium'
                          : 'bg-[#FAF8FC] border-[#3A2B42]/12 text-[#3A2B42] hover:border-[#4A235A]/50'
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price Range */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-[13px] font-semibold text-[#1E1126]">محدوده قیمت</p>
                <span className="num-tabular text-[11.5px] font-medium text-[#4A235A]">
                  {formatToman(minPrice)} – {formatToman(maxPrice)}
                </span>
              </div>
              <div className="space-y-2">
                <label className="block text-[11px] text-[#6E5F77]">حداقل (تومان)</label>
                <input
                  type="range"
                  min={0}
                  max={6000000}
                  step={200000}
                  value={minPrice}
                  onChange={(e) => setMinPrice(Math.min(Number(e.target.value), maxPrice - 200000))}
                  className="w-full plum-range cursor-pointer"
                />
                <label className="block text-[11px] text-[#6E5F77]">حداکثر (تومان)</label>
                <input
                  type="range"
                  min={800000}
                  max={MAX_CATALOG_PRICE}
                  step={100000}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Math.max(Number(e.target.value), minPrice + 200000))}
                  className="w-full plum-range cursor-pointer"
                />
              </div>
            </div>

            {/* Minimum Rating */}
            <div>
              <p className="text-[13px] font-semibold text-[#1E1126] mb-2.5">حداقل امتیاز خریداران</p>
              <div className="flex gap-2">
                {[0, 4.7, 4.9].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setMinRating(r)}
                    className={`flex-1 h-9 rounded-lg border text-[12px] font-medium inline-flex items-center justify-center gap-1 transition-colors ${
                      minRating === r
                        ? 'bg-[#F6F0E3] border-[#C5A059] text-[#7D5E26]'
                        : 'bg-[#FAF8FC] border-[#3A2B42]/12 text-[#5B4B64]'
                    }`}
                  >
                    {r === 0 ? (
                      'همه'
                    ) : (
                      <>
                        <Star className="w-3 h-3 fill-[#C5A059] text-[#C5A059]" />
                        <span className="num-tabular">{toPersianDigits(r)}+</span>
                      </>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Availability Toggles */}
            <div className="space-y-2.5 pt-3 border-t border-[#3A2B42]/10 text-[13px]">
              {[
                { label: 'فقط کالاهای موجود', checked: inStockOnly, set: setInStockOnly },
                { label: 'دارای تخفیف ویژه', checked: onSaleOnly, set: setOnSaleOnly },
                { label: 'فقط جدیدترین‌ها', checked: newOnly, set: setNewOnly },
                { label: 'تولید محدود', checked: limitedOnly, set: setLimitedOnly },
              ].map((t) => (
                <label key={t.label} className="flex items-center justify-between cursor-pointer py-0.5">
                  <span className="text-[#3A2B42]">{t.label}</span>
                  <input
                    type="checkbox"
                    checked={t.checked}
                    onChange={(e) => t.set(e.target.checked)}
                    className="w-4 h-4 accent-[#4A235A]"
                  />
                </label>
              ))}
            </div>
          </aside>

          {/* Results Column */}
          <div className="lg:col-span-9 space-y-5">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border border-[#3A2B42]/10 px-4 py-3 shadow-xs">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => openOverlay('filter')}
                  className="lg:hidden h-10 px-3.5 rounded-lg bg-[#EFE9F5] text-[#4A235A] text-[13px] font-medium inline-flex items-center gap-1.5"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  <span>فیلتر</span>
                </button>
                <span className="num-tabular text-[13px] font-medium text-[#3A2B42]">
                  {toPersianDigits(results.length)} اثر یافت شد
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                {/* Sort Select */}
                <div className="relative">
                  <ArrowUpDown className="w-3.5 h-3.5 text-[#6E5F77] pointer-events-none absolute top-1/2 -translate-y-1/2 start-3" />
                  <select
                    aria-label="مرتب‌سازی"
                    value={sort}
                    onChange={(e) => setSort(e.target.value as AdvancedSort)}
                    className="appearance-none h-10 ps-9 pe-8 rounded-lg bg-[#FAF8FC] border border-[#3A2B42]/14 text-[13px] font-medium text-[#1E1126] outline-none cursor-pointer"
                  >
                    <option value="popular">محبوب‌ترین</option>
                    <option value="newest">جدیدترین</option>
                    <option value="rating">بالاترین امتیاز</option>
                    <option value="price-asc">ارزان‌ترین</option>
                    <option value="price-desc">گران‌ترین</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#6E5F77] pointer-events-none absolute top-1/2 -translate-y-1/2 end-2.5" />
                </div>

                {/* Desktop Grid Toggle */}
                <div className="hidden lg:flex items-center border border-[#3A2B42]/14 rounded-lg p-0.5 bg-[#FAF8FC]">
                  <button
                    type="button"
                    aria-label="نمایش ۳ ستونه"
                    onClick={() => setCols(3)}
                    className={`w-8 h-8 rounded-md flex items-center justify-center transition-colors ${
                      cols === 3 ? 'bg-[#4A235A] text-white' : 'text-[#6E5F77]'
                    }`}
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="نمایش ۴ ستونه"
                    onClick={() => setCols(4)}
                    className={`w-8 h-8 rounded-md flex items-center justify-center transition-colors ${
                      cols === 4 ? 'bg-[#4A235A] text-white' : 'text-[#6E5F77]'
                    }`}
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Active Chips */}
            {activeCount > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#EFE9F5] text-[#4A235A] text-[12px]"
                  >
                    جستجو: {searchQuery} <X className="w-3.5 h-3.5" />
                  </button>
                )}
                {colorFamilies.map((cf) => (
                  <button
                    key={cf}
                    type="button"
                    onClick={() => setColorFamilies((p) => p.filter((x) => x !== cf))}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#EFE9F5] text-[#4A235A] text-[12px]"
                  >
                    {COLOR_PALETTE_SWATCHES.find((s) => s.family === cf)?.label}{' '}
                    <X className="w-3.5 h-3.5" />
                  </button>
                ))}
                {fabricGroups.map((fg) => (
                  <button
                    key={fg}
                    type="button"
                    onClick={() => setFabricGroups((p) => p.filter((x) => x !== fg))}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#EFE9F5] text-[#4A235A] text-[12px]"
                  >
                    {FABRIC_FILTERS.find((f) => f.group === fg)?.label}{' '}
                    <X className="w-3.5 h-3.5" />
                  </button>
                ))}
                {selectedSizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSizes((p) => p.filter((x) => x !== sz))}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#EFE9F5] text-[#4A235A] text-[12px]"
                  >
                    {sz} <X className="w-3.5 h-3.5" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={clearAll}
                  className="inline-flex items-center gap-1 text-[12px] font-medium text-[#7F2B3F] px-2"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  بازنشانی همه
                </button>
              </div>
            )}

            {/* Grid */}
            {results.length > 0 ? (
              <div
                className={`grid grid-cols-2 md:grid-cols-3 ${
                  cols === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
                } gap-x-3.5 sm:gap-x-5 gap-y-7 sm:gap-y-10`}
              >
                {results.map((product, idx) => (
                  <ProductCard key={product.id} product={product} index={idx} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl border border-[#3A2B42]/10 py-16 px-6 text-center space-y-4">
                <p className="font-editorial text-[24px] text-[#1E1126]">
                  محصولی با این فیلترها پیدا نشد
                </p>
                <p className="text-[13.5px] text-[#6E5F77]">
                  بخشی از فیلترها را بردارید یا کل کالکشن متینا را مشاهده کنید.
                </p>
                <button
                  type="button"
                  onClick={clearAll}
                  className="h-11 px-6 rounded-lg bg-[#4A235A] text-white text-[13.5px] font-medium"
                >
                  نمایش همه محصولات
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
