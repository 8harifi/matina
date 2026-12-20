import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, Clock, TrendingUp, ShoppingBag } from 'lucide-react';
import { useStore } from '../../store/StoreContext';
import { formatToman, normalizePersian, toPersianDigits } from '../../utils/persian';
import { SheetShell } from './SheetShell';

const TRENDING_TERMS = [
  'شال ابریشم',
  'عبای مجلسی',
  'یاسی',
  'آمتیست',
  'ساتن',
  'مگنت حجاب',
];

export const SearchOverlay: React.FC = () => {
  const {
    activeOverlay,
    closeOverlay,
    products,
    recentSearches,
    addRecentSearch,
    clearRecentSearches,
    openProductDetail,
    addToCart,
    setFilters,
  } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const open = activeOverlay === 'search';

  useEffect(() => {
    if (open) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 120);
      return () => window.clearTimeout(t);
    }
  }, [open]);

  const results = useMemo(() => {
    const q = normalizePersian(query);
    if (!q) return [];
    return products.filter((p) => {
      const hay = normalizePersian(
        `${p.title} ${p.subtitle} ${p.fabric} ${p.tags.join(' ')} ${p.colors
          .map((c) => c.name)
          .join(' ')}`
      );
      return hay.includes(q);
    });
  }, [products, query]);

  const commitSearch = (term: string) => {
    const clean = term.trim();
    if (!clean) return;
    addRecentSearch(clean);
    setFilters((prev) => ({ ...prev, category: 'all', searchQuery: clean }));
    closeOverlay();
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <SheetShell open={open} onClose={closeOverlay} variant="top-spotlight" ariaLabel="جستجو در فروشگاه">
      <div className="max-w-3xl w-full mx-auto px-4 sm:px-6 pt-5 pb-6 flex flex-col max-h-[90dvh]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            commitSearch(query);
          }}
          className="flex items-center gap-3 border-b border-[#4A235A]/20 pb-3.5"
        >
          <Search className="w-5 h-5 text-[#4A235A] shrink-0" strokeWidth={1.8} />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجوی شال ابریشم، عبا، رنگ یا جنس پارچه..."
            className="flex-1 bg-transparent outline-none text-[#1E1126] placeholder:text-[#8F8098]"
          />
          {query && (
            <button
              type="button"
              aria-label="پاک کردن"
              onClick={() => setQuery('')}
              className="p-1.5 text-[#6E5F77] hover:text-[#1E1126]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={closeOverlay}
            className="px-3 py-1.5 rounded-lg text-[13px] font-medium text-[#5B4B64] hover:bg-[#EFE9F5]"
          >
            بستن
          </button>
        </form>

        <div className="overflow-y-auto pt-5 space-y-6 no-scrollbar">
          {!query.trim() ? (
            <>
              {recentSearches.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#5B4B64]">
                      <Clock className="w-3.5 h-3.5" />
                      جستجوهای اخیر
                    </span>
                    <button
                      type="button"
                      onClick={clearRecentSearches}
                      className="text-[12px] text-[#7F2B3F] hover:underline"
                    >
                      پاک کردن
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {recentSearches.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setQuery(term)}
                        className="px-3.5 py-2 rounded-full bg-[#FAF8FC] border border-[#3A2B42]/12 text-[13px] text-[#3A2B42] hover:border-[#4A235A]"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <p className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#5B4B64] mb-3">
                  <TrendingUp className="w-3.5 h-3.5 text-[#7D5E26]" />
                  پرطرفدارترین جستجوها
                </p>
                <div className="flex flex-wrap gap-2">
                  {TRENDING_TERMS.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setQuery(term)}
                      className="px-3.5 py-2 rounded-full bg-[#EFE9F5] text-[#4A235A] text-[13px] font-medium hover:bg-[#DFD3EA] transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[12.5px] font-medium text-[#5B4B64] mb-3">پیشنهاد ویژه متینا</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {products.slice(0, 3).map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        closeOverlay();
                        openProductDetail(p.id);
                      }}
                      className="flex items-center gap-2.5 p-2 rounded-xl bg-[#FAF8FC] hover:bg-[#EFE9F5] text-start transition-colors"
                    >
                      <img
                        src={p.images[0]}
                        alt={p.title}
                        className="w-12 h-16 rounded-lg object-cover object-top shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-[12px] font-medium text-[#1E1126] line-clamp-2">{p.title}</p>
                        <p className="num-tabular text-[11px] text-[#4A235A] mt-0.5">
                          {formatToman(p.price)} ت
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : results.length > 0 ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="num-tabular text-[12.5px] text-[#6E5F77]">
                  {toPersianDigits(results.length)} نتیجه یافت شد
                </p>
                <button
                  type="button"
                  onClick={() => commitSearch(query)}
                  className="text-[12.5px] font-medium text-[#4A235A] hover:underline"
                >
                  مشاهده همه در فروشگاه
                </button>
              </div>
              <div className="divide-y divide-[#3A2B42]/8">
                {results.slice(0, 8).map((p) => (
                  <div
                    key={p.id}
                    className="py-3 flex items-center gap-3.5 hover:bg-[#FAF8FC] -mx-2 px-2 rounded-xl transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        addRecentSearch(query);
                        closeOverlay();
                        openProductDetail(p.id);
                      }}
                      className="flex items-center gap-3.5 flex-1 min-w-0 text-start"
                    >
                      <img
                        src={p.images[0]}
                        alt={p.title}
                        className="w-14 h-[72px] rounded-xl object-cover object-top shrink-0 bg-[#EFE9F5]"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-[13.5px] font-semibold text-[#1E1126] line-clamp-1">
                          {p.title}
                        </p>
                        <p className="text-[12px] text-[#6E5F77] line-clamp-1 mt-0.5">{p.fabric}</p>
                        <p className="num-tabular text-[13px] font-semibold text-[#4A235A] mt-1">
                          {formatToman(p.price)}{' '}
                          <span className="text-[11px] font-normal text-[#6E5F77]">تومان</span>
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      aria-label="افزودن به سبد خرید"
                      onClick={() => {
                        addRecentSearch(query);
                        if (p.sizes.length > 1) {
                          closeOverlay();
                          openProductDetail(p.id);
                        } else {
                          addToCart(p, p.colors[0].name, p.sizes[0], 1);
                        }
                      }}
                      className="w-10 h-10 rounded-full bg-[#EFE9F5] hover:bg-[#4A235A] text-[#4A235A] hover:text-white flex items-center justify-center shrink-0 transition-colors"
                    >
                      <ShoppingBag className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="py-10 text-center space-y-2">
              <p className="font-editorial text-[20px] text-[#1E1126]">نتیجه‌ای یافت نشد</p>
              <p className="text-[13px] text-[#6E5F77]">
                واژه‌ی دیگری مثل «شال»، «عبا»، «ابریشم» یا «یاسی» را امتحان کنید.
              </p>
            </div>
          )}
        </div>
      </div>
    </SheetShell>
  );
};
