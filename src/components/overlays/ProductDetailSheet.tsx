import React, { useEffect, useState } from 'react';
import { X, Heart, ShoppingBag, Star, Ruler, ChevronDown, Gift, Check, ExternalLink } from 'lucide-react';
import { useStore } from '../../store/StoreContext';
import { useRouter } from '../../store/RouterContext';
import { calcDiscountPercent, formatToman, toPersianDigits } from '../../utils/persian';
import { SheetShell } from './SheetShell';

export const ProductDetailSheet: React.FC = () => {
  const {
    products,
    selectedProductId,
    closeProductDetail,
    addToCart,
    toggleWishlist,
    isWishlisted,
    openSizeGuide,
    giftWrap,
    setGiftWrap,
  } = useStore();
  const { goProduct } = useRouter();

  const product = products.find((p) => p.id === selectedProductId) || null;
  const [colorIdx, setColorIdx] = useState(0);
  const [size, setSize] = useState('');
  const [imgIdx, setImgIdx] = useState(0);
  const [openAcc, setOpenAcc] = useState<'desc' | 'care' | 'ship'>('desc');
  const [addedFlash, setAddedFlash] = useState(false);

  useEffect(() => {
    if (product) {
      setColorIdx(0);
      setSize(product.sizes[0]);
      setImgIdx(0);
      setOpenAcc('desc');
      setAddedFlash(false);
    }
  }, [product]);

  if (!product) return null;

  const activeColor = product.colors[colorIdx] || product.colors[0];
  const displayImg =
    imgIdx === 0 && activeColor.image ? activeColor.image : product.images[imgIdx] || product.images[0];
  const liked = isWishlisted(product.id);
  const discountPct = calcDiscountPercent(product.price, product.compareAtPrice);
  const guideTab =
    product.categorySlug === 'abaya-chador'
      ? 'abaya'
      : product.categorySlug === 'manto-sets'
      ? 'manto'
      : 'scarf';

  const handleAdd = () => {
    addToCart(product, activeColor.name, size, 1);
    setAddedFlash(true);
    window.setTimeout(() => setAddedFlash(false), 950);
  };

  return (
    <SheetShell
      open={Boolean(product)}
      onClose={closeProductDetail}
      variant="bottom-or-modal"
      maxWidthClass="max-w-4xl"
      zIndexClass="z-50"
      ariaLabel={product.title}
    >
      <div className="relative flex flex-col md:grid md:grid-cols-12 flex-1 min-h-0 overflow-hidden">
        {/* Close Button */}
        <button
          type="button"
          aria-label="بستن جزئیات"
          onClick={closeProductDetail}
          className="absolute top-3 end-3 z-20 w-10 h-10 rounded-full bg-white/90 hover:bg-white backdrop-blur-sm shadow-md flex items-center justify-center text-[#1E1126]"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable Inner Content on Mobile / Split Columns on Desktop */}
        <div className="md:col-span-6 overflow-y-auto md:overflow-hidden flex flex-col bg-[#F3EFF7]">
          <div className="relative aspect-[4/4.3] md:aspect-auto md:flex-1 min-h-[260px] md:min-h-[480px] overflow-hidden">
            <img
              src={displayImg}
              alt={product.title}
              style={imgIdx === 0 && activeColor.filterCss ? { filter: activeColor.filterCss } : undefined}
              className="w-full h-full object-cover object-top"
            />
            {discountPct > 0 && (
              <span className="num-tabular absolute top-3 start-3 px-3 py-1 rounded-full bg-[#7F2B3F] text-white text-[11.5px] font-medium">
                {toPersianDigits(discountPct)}٪ تخفیف
              </span>
            )}
          </div>

          {product.images.length > 1 && (
            <div className="flex items-center gap-2 p-3 bg-white/80 overflow-x-auto no-scrollbar">
              {product.images.map((src, i) => (
                <button
                  key={src + i}
                  type="button"
                  onClick={() => setImgIdx(i)}
                  className={`w-14 h-16 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                    i === imgIdx ? 'border-[#4A235A]' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={src} alt="" className="w-full h-full object-cover object-top" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details Column */}
        <div className="md:col-span-6 flex flex-col min-h-0 flex-1 bg-white">
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5 no-scrollbar">
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5 pe-12">
                <span className="text-[12px] font-medium text-[#7D5E26]">{product.fabric}</span>
                <span className="num-tabular inline-flex items-center gap-1 text-[12px] text-[#5B4B64]">
                  <Star className="w-3.5 h-3.5 fill-[#C5A059] text-[#C5A059]" />
                  {toPersianDigits(product.rating)} ({toPersianDigits(product.reviewCount)} نظر)
                </span>
              </div>

              <h2 className="font-editorial text-[24px] sm:text-[26px] text-[#1E1126] leading-[1.4]">
                {product.title}
              </h2>
              <p className="text-[13px] text-[#6E5F77] mt-1">{product.subtitle}</p>

              <div className="flex items-baseline gap-3 mt-3">
                <span className="num-tabular text-[22px] font-bold text-[#4A235A]">
                  {formatToman(product.price)}{' '}
                  <span className="text-[13px] font-normal text-[#6E5F77]">تومان</span>
                </span>
                {product.compareAtPrice && (
                  <span className="num-tabular text-[14px] text-[#8F8098] line-through">
                    {formatToman(product.compareAtPrice)}
                  </span>
                )}
              </div>

              {product.stock <= 5 && (
                <p className="num-tabular mt-2 inline-flex items-center gap-1.5 text-[12px] font-medium text-[#8C5E14] bg-[#F9F2E4] px-3 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8C5E14] animate-pulse" />
                  تنها {toPersianDigits(product.stock)} عدد در موجودی کالکشن باقی‌مانده
                </p>
              )}

              <div className="mt-3">
                <button
                  type="button"
                  onClick={() => {
                    const id = product.id;
                    closeProductDetail();
                    goProduct(id);
                  }}
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#4A235A] hover:underline"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>مشاهده صفحه کامل این اثر (بزرگ‌نمایی و دیدگاه‌ها)</span>
                </button>
              </div>
            </div>

            {/* Color Picker */}
            <div>
              <p className="text-[12.5px] text-[#5B4B64] mb-2.5">
                رنگ انتخابی: <span className="font-semibold text-[#1E1126]">{activeColor.name}</span>
              </p>
              <div className="flex items-center flex-wrap gap-2.5">
                {product.colors.map((c, idx) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => {
                      setColorIdx(idx);
                      setImgIdx(0);
                    }}
                    className={`w-10 h-10 rounded-full border border-black/15 transition-all flex items-center justify-center ${
                      idx === colorIdx
                        ? 'ring-2 ring-[#4A235A] ring-offset-2 scale-105'
                        : 'hover:scale-105'
                    }`}
                    style={{ backgroundColor: c.hex }}
                    aria-label={c.name}
                  />
                ))}
              </div>
            </div>

            {/* Size Picker */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[12.5px] text-[#5B4B64]">
                  سایز / قد: <span className="font-semibold text-[#1E1126]">{size}</span>
                </span>
                <button
                  type="button"
                  onClick={() => openSizeGuide(guideTab)}
                  className="inline-flex items-center gap-1 text-[12px] font-medium text-[#4A235A] hover:underline"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  راهنمای سایز
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`h-11 px-4 rounded-lg text-[13px] font-medium border transition-all ${
                      size === s
                        ? 'bg-[#4A235A] border-[#4A235A] text-white'
                        : 'bg-[#FAF8FC] border-[#3A2B42]/14 text-[#1E1126] hover:border-[#4A235A]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Luxury Gift Wrap Toggle */}
            <label className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#FAF8FC] border border-[#C5A059]/30 cursor-pointer">
              <div className="flex items-center gap-2.5">
                <Gift className="w-4.5 h-4.5 text-[#7D5E26] shrink-0" />
                <div>
                  <p className="text-[13px] font-medium text-[#1E1126]">
                    بسته‌بندی کادویی لوکس متینا
                  </p>
                  <p className="text-[11.5px] text-[#6E5F77]">جعبه سخت معطر + کارت تبریک دست‌نویس</p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={giftWrap}
                onChange={(e) => setGiftWrap(e.target.checked)}
                className="w-4.5 h-4.5 accent-[#4A235A]"
              />
            </label>

            {/* Accordions */}
            <div className="divide-y divide-[#3A2B42]/10 border-y border-[#3A2B42]/10 text-[13px]">
              {[
                { id: 'desc' as const, title: 'معرفی و ویژگی‌ها', body: product.description },
                { id: 'care' as const, title: 'نحوه شست‌وشو و نگهداری', body: product.careNote },
                {
                  id: 'ship' as const,
                  title: 'ارسال و شرایط تعویض',
                  body: 'ارسال اکسپرس تهران طی ۲۴ ساعت و پست پیشتاز سراسر ایران طی ۲ تا ۴ روز کاری. ارسال بالای ۲٬۵۰۰٬۰۰۰ تومان رایگان است. امکان تعویض سایز تا ۷ روز پس از تحویل.',
                },
              ].map((sec) => {
                const active = openAcc === sec.id;
                return (
                  <div key={sec.id}>
                    <button
                      type="button"
                      onClick={() => setOpenAcc(sec.id)}
                      className="w-full py-3 flex items-center justify-between font-medium text-[#1E1126]"
                    >
                      <span>{sec.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#6B4C7A] transition-transform ${
                          active ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {active && (
                      <p className="pb-3.5 text-[#5B4B64] leading-[1.9]">{sec.body}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sticky Bottom CTA */}
          <div className="p-4 border-t border-[#3A2B42]/10 bg-white flex items-center gap-2.5 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <button
              type="button"
              aria-label={liked ? 'حذف از علاقه‌مندی' : 'افزودن به علاقه‌مندی'}
              onClick={() => toggleWishlist(product.id)}
              className={`w-12 h-12 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                liked
                  ? 'border-[#4A235A] bg-[#EFE9F5] text-[#4A235A]'
                  : 'border-[#3A2B42]/16 text-[#3A2B42] hover:border-[#4A235A]'
              }`}
            >
              <Heart className={`w-5 h-5 ${liked ? 'fill-[#4A235A]' : ''}`} strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={handleAdd}
              className={`btn-sheen flex-1 h-12 rounded-lg text-[14px] font-medium inline-flex items-center justify-center gap-2 transition-colors ${
                addedFlash
                  ? 'bg-[#2F5D50] text-white'
                  : 'bg-[#4A235A] hover:bg-[#381845] text-[#F8F4F0]'
              }`}
            >
              {addedFlash ? (
                <>
                  <Check className="w-4.5 h-4.5" strokeWidth={2.5} />
                  <span>به سبد خرید افزوده شد</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" strokeWidth={1.7} />
                  <span>افزودن به سبد خرید</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </SheetShell>
  );
};
