import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Heart,
  ShoppingBag,
  Star,
  Ruler,
  Gift,
  Truck,
  RefreshCw,
  ShieldCheck,
  Share2,
  Plus,
  Minus,
  ChevronLeft,
  Check,
  Sparkles,
  ZoomIn,
} from 'lucide-react';
import { CATEGORIES, REVIEWS } from '../data/catalog';
import { useStore } from '../store/StoreContext';
import { useRouter } from '../store/RouterContext';
import { calcDiscountPercent, formatToman, toPersianDigits } from '../utils/persian';
import { ProductCard } from '../components/catalog/ProductCard';
import { MagneticButton } from '../components/motion/MagneticButton';

interface ProductPageProps {
  productId: string;
}

export const ProductPage: React.FC<ProductPageProps> = ({ productId }) => {
  const {
    products,
    addToCart,
    toggleWishlist,
    isWishlisted,
    openSizeGuide,
    giftWrap,
    setGiftWrap,
    giftNote,
    setGiftNote,
    pushToast,
  } = useStore();
  const { goHome, goShop } = useRouter();

  const product = products.find((p) => p.id === productId) || products[0];
  const category = CATEGORIES.find((c) => c.slug === product.categorySlug);

  const [colorIdx, setColorIdx] = useState(0);
  const [size, setSize] = useState(product.sizes[0]);
  const [qty, setQty] = useState(1);
  const [imgIdx, setImgIdx] = useState(0);
  const [tab, setTab] = useState<'specs' | 'care' | 'reviews'>('specs');
  const [zoomPos, setZoomPos] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });
  const [localReviews, setLocalReviews] = useState(
    REVIEWS.filter((r) => r.productId === product.id)
  );
  const [reviewName, setReviewName] = useState('');
  const [reviewText, setReviewText] = useState('');
  const [addedFlash, setAddedFlash] = useState(false);

  useEffect(() => {
    setColorIdx(0);
    setSize(product.sizes[0]);
    setQty(1);
    setImgIdx(0);
    setTab('specs');
    setLocalReviews(REVIEWS.filter((r) => r.productId === product.id));
  }, [product]);

  const activeColor = product.colors[colorIdx] || product.colors[0];
  const displayImg =
    imgIdx === 0 && activeColor.image ? activeColor.image : product.images[imgIdx] || product.images[0];
  const liked = isWishlisted(product.id);
  const discountPct = calcDiscountPercent(product.price, product.compareAtPrice);

  const related = products
    .filter((p) => p.id !== product.id)
    .sort((a, b) =>
      a.categorySlug === product.categorySlug ? -1 : b.categorySlug === product.categorySlug ? 1 : 0
    )
    .slice(0, 4);

  const guideTab =
    product.categorySlug === 'abaya-chador'
      ? 'abaya'
      : product.categorySlug === 'manto-sets'
      ? 'manto'
      : 'scarf';

  const handleAdd = () => {
    addToCart(product, activeColor.name, size, qty);
    setAddedFlash(true);
    window.setTimeout(() => setAddedFlash(false), 1000);
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    pushToast({ type: 'success', message: 'لینک این محصول کپی شد' });
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewName.trim().length < 2 || reviewText.trim().length < 8) {
      pushToast({ type: 'warning', message: 'لطفاً نام و متن دیدگاه خود را کامل وارد کنید.' });
      return;
    }
    setLocalReviews((prev) => [
      {
        id: `local-${Date.now()}`,
        name: reviewName.trim(),
        city: 'همراه متینا',
        date: 'همین الان',
        rating: 5,
        productId: product.id,
        productTitle: product.title,
        image: product.images[0],
        comment: reviewText.trim(),
      },
      ...prev,
    ]);
    setReviewName('');
    setReviewText('');
    pushToast({ type: 'success', message: 'دیدگاه شما با سپاس ثبت شد' });
  };

  return (
    <div className="bg-[#FAF8FC] min-h-screen pb-24 lg:pb-16">
      {/* Breadcrumb */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 py-5">
        <nav aria-label="مسیر صفحه" className="flex items-center flex-wrap gap-2 text-[12.5px] text-[#6E5F77]">
          <button type="button" onClick={goHome} className="hover:text-[#4A235A]">
            خانه
          </button>
          <ChevronLeft className="w-3.5 h-3.5" />
          <button type="button" onClick={() => goShop('all')} className="hover:text-[#4A235A]">
            فروشگاه
          </button>
          {category && (
            <>
              <ChevronLeft className="w-3.5 h-3.5" />
              <button
                type="button"
                onClick={() => goShop(category.slug)}
                className="hover:text-[#4A235A]"
              >
                {category.name}
              </button>
            </>
          )}
          <ChevronLeft className="w-3.5 h-3.5" />
          <span className="text-[#1E1126] font-medium truncate max-w-[200px] sm:max-w-none">
            {product.title}
          </span>
        </nav>
      </div>

      {/* Main Split Section */}
      <section className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 grid lg:grid-cols-12 gap-8 lg:gap-14 items-start">
        {/* Gallery */}
        <div className="lg:col-span-6 space-y-3.5 lg:sticky lg:top-[96px]">
          <div
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              setZoomPos({
                x: ((e.clientX - rect.left) / rect.width) * 100,
                y: ((e.clientY - rect.top) / rect.height) * 100,
                active: true,
              });
            }}
            onMouseLeave={() => setZoomPos((z) => ({ ...z, active: false }))}
            className="relative aspect-[3/4] rounded-3xl overflow-hidden bg-[#EFE9F5] border border-[#3A2B42]/10 shadow-[0_24px_60px_-28px_rgba(30,17,38,0.28)] cursor-zoom-in"
          >
            <motion.img
              key={displayImg + colorIdx}
              initial={{ opacity: 0.7, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
              src={displayImg}
              alt={product.title}
              style={{
                ...(imgIdx === 0 && activeColor.filterCss ? { filter: activeColor.filterCss } : {}),
                transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                transform: zoomPos.active ? 'scale(1.65)' : 'scale(1)',
              }}
              className="w-full h-full object-cover object-top transition-transform duration-200 ease-out"
            />
            {discountPct > 0 && (
              <span className="num-tabular absolute top-4 start-4 px-3 py-1 rounded-full bg-[#7F2B3F] text-white text-[12px] font-medium shadow-md">
                {toPersianDigits(discountPct)}٪ تخفیف
              </span>
            )}
            <span className="hidden lg:inline-flex items-center gap-1.5 absolute bottom-4 end-4 px-3 py-1.5 rounded-full bg-white/88 backdrop-blur-sm text-[11px] text-[#3A2B42] shadow-sm pointer-events-none">
              <ZoomIn className="w-3.5 h-3.5" />
              برای بزرگ‌نمایی نگه دارید
            </span>
          </div>

          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
              {product.images.map((src, i) => (
                <button
                  key={src + i}
                  type="button"
                  onClick={() => setImgIdx(i)}
                  className={`w-20 h-24 rounded-2xl overflow-hidden shrink-0 border-2 transition-all ${
                    i === imgIdx
                      ? 'border-[#4A235A] shadow-md scale-[1.03]'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={src} alt="" className="w-full h-full object-cover object-top" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details & Purchase Panel */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex items-center justify-between gap-3 mb-2">
              <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#7D5E26] bg-[#F6F0E3] px-3 py-1 rounded-full">
                <Sparkles className="w-3.5 h-3.5" />
                {product.fabric}
              </span>
              <span className="num-tabular inline-flex items-center gap-1 text-[13px] text-[#5B4B64]">
                <Star className="w-4 h-4 fill-[#C5A059] text-[#C5A059]" />
                {toPersianDigits(product.rating)} ({toPersianDigits(product.reviewCount)} دیدگاه)
              </span>
            </div>

            <h1
              className="font-editorial text-[#1E1126] mb-2"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.75rem)', lineHeight: 1.42 }}
            >
              {product.title}
            </h1>
            <p className="text-[14.5px] text-[#6E5F77]">{product.subtitle}</p>

            <div className="flex items-baseline gap-3 mt-5">
              <span className="num-tabular text-[28px] sm:text-[32px] font-bold text-[#4A235A]">
                {formatToman(product.price)}{' '}
                <span className="text-[14px] font-normal text-[#6E5F77]">تومان</span>
              </span>
              {product.compareAtPrice && (
                <span className="num-tabular text-[16px] text-[#8F8098] line-through">
                  {formatToman(product.compareAtPrice)}
                </span>
              )}
            </div>
          </div>

          <p className="text-[14.5px] leading-[1.95] text-[#3A2B42]">{product.description}</p>

          {/* Scarcity Bar */}
          {product.stock <= 6 && (
            <div className="p-3.5 rounded-xl bg-[#F9F2E4] border border-[#E3CCA0] space-y-2">
              <p className="num-tabular text-[12.5px] font-medium text-[#8C5E14]">
                تنها {toPersianDigits(product.stock)} عدد در موجودی این کالکشن باقی مانده است
              </p>
              <div className="h-1.5 rounded-full bg-[#E3CCA0]/50 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#8C5E14]"
                  style={{ width: `${Math.min(100, (product.stock / 10) * 100)}%` }}
                />
              </div>
            </div>
          )}

          {/* Purchase Config Card */}
          <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#3A2B42]/10 shadow-sm space-y-5">
            {/* Color Swatches */}
            <div>
              <p className="text-[13px] text-[#5B4B64] mb-2.5">
                رنگ انتخابی:{' '}
                <strong className="text-[#1E1126]">{activeColor.name}</strong>
              </p>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((c, idx) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => {
                      setColorIdx(idx);
                      setImgIdx(0);
                    }}
                    className={`w-11 h-11 rounded-full border border-black/15 transition-all ${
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

            {/* Size Selector */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[13px] text-[#5B4B64]">
                  سایز / قد: <strong className="text-[#1E1126]">{size}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => openSizeGuide(guideTab)}
                  className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#4A235A] hover:underline"
                >
                  <Ruler className="w-4 h-4" />
                  راهنمای سایز و قد
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`h-11 px-4 rounded-xl text-[13px] font-medium border transition-all ${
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

            {/* Gift Wrap */}
            <div className="space-y-2 pt-1">
              <label className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#FAF8FC] border border-[#C5A059]/35 cursor-pointer">
                <div className="flex items-center gap-2.5">
                  <Gift className="w-4.5 h-4.5 text-[#7D5E26] shrink-0" />
                  <div>
                    <p className="text-[13px] font-medium text-[#1E1126]">
                      بسته‌بندی هدیه معطر متینا
                    </p>
                    <p className="text-[11.5px] text-[#6E5F77]">
                      جعبه سخت اختصاصی + روبان ساتن + کارت تبریک
                    </p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={giftWrap}
                  onChange={(e) => setGiftWrap(e.target.checked)}
                  className="w-4.5 h-4.5 accent-[#4A235A]"
                />
              </label>
              {giftWrap && (
                <input
                  type="text"
                  maxLength={100}
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  placeholder="متن دلخواه روی کارت تبریک (اختیاری)..."
                  className="w-full h-10 px-3.5 rounded-lg bg-[#FAF8FC] border border-[#3A2B42]/14 text-[13px] outline-none focus:border-[#4A235A]"
                />
              )}
            </div>

            {/* Quantity + Actions */}
            <div className="flex items-center gap-2.5 pt-2">
              <div className="inline-flex items-center border border-[#3A2B42]/16 rounded-xl h-13 overflow-hidden shrink-0">
                <button
                  type="button"
                  aria-label="افزایش تعداد"
                  onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                  className="w-11 h-full flex items-center justify-center hover:bg-[#EFE9F5]"
                >
                  <Plus className="w-4 h-4" />
                </button>
                <span className="num-tabular w-9 text-center text-[15px] font-semibold">
                  {toPersianDigits(qty)}
                </span>
                <button
                  type="button"
                  aria-label="کاهش تعداد"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-11 h-full flex items-center justify-center hover:bg-[#EFE9F5]"
                >
                  <Minus className="w-4 h-4" />
                </button>
              </div>

              <MagneticButton
                strength={0.14}
                onClick={handleAdd}
                className={`btn-sheen flex-1 h-13 rounded-xl text-[14.5px] font-medium inline-flex items-center justify-center gap-2 transition-colors ${
                  addedFlash
                    ? 'bg-[#2F5D50] text-white'
                    : 'bg-[#4A235A] hover:bg-[#381845] text-[#F8F4F0]'
                }`}
              >
                {addedFlash ? (
                  <>
                    <Check className="w-4.5 h-4.5" strokeWidth={2.5} />
                    <span>اضافه شد</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4.5 h-4.5" />
                    <span>افزودن به سبد خرید</span>
                  </>
                )}
              </MagneticButton>

              <button
                type="button"
                aria-label="علاقه‌مندی"
                onClick={() => toggleWishlist(product.id)}
                className={`w-13 h-13 rounded-xl border flex items-center justify-center shrink-0 transition-colors ${
                  liked
                    ? 'bg-[#EFE9F5] border-[#4A235A] text-[#4A235A]'
                    : 'border-[#3A2B42]/16 text-[#3A2B42] hover:border-[#4A235A]'
                }`}
              >
                <Heart className={`w-5 h-5 ${liked ? 'fill-[#4A235A]' : ''}`} />
              </button>

              <button
                type="button"
                aria-label="اشتراک‌گذاری"
                onClick={handleShare}
                className="hidden sm:flex w-13 h-13 rounded-xl border border-[#3A2B42]/16 text-[#3A2B42] hover:border-[#4A235A] items-center justify-center shrink-0"
              >
                <Share2 className="w-4.5 h-4.5" />
              </button>
            </div>
          </div>

          {/* Trust Mini Strip */}
          <div className="grid grid-cols-3 gap-3 text-center text-[11.5px] text-[#5B4B64]">
            <div className="bg-white rounded-2xl p-3 border border-[#3A2B42]/8 flex flex-col items-center gap-1.5">
              <Truck className="w-4.5 h-4.5 text-[#4A235A]" />
              <span>ارسال اکسپرس</span>
            </div>
            <div className="bg-white rounded-2xl p-3 border border-[#3A2B42]/8 flex flex-col items-center gap-1.5">
              <RefreshCw className="w-4.5 h-4.5 text-[#4A235A]" />
              <span>تعویض تا ۷ روز</span>
            </div>
            <div className="bg-white rounded-2xl p-3 border border-[#3A2B42]/8 flex flex-col items-center gap-1.5">
              <ShieldCheck className="w-4.5 h-4.5 text-[#4A235A]" />
              <span>ضمانت اصالت</span>
            </div>
          </div>

          {/* Tabs: Specs / Care / Reviews */}
          <div className="bg-white rounded-3xl border border-[#3A2B42]/10 p-5 sm:p-6">
            <div className="flex gap-6 border-b border-[#3A2B42]/10 mb-5 overflow-x-auto no-scrollbar">
              {[
                { id: 'specs' as const, label: 'مشخصات اثر' },
                { id: 'care' as const, label: 'مراقبت و شست‌وشو' },
                {
                  id: 'reviews' as const,
                  label: `دیدگاه‌ها (${toPersianDigits(localReviews.length)})`,
                },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`pb-3 text-[13.5px] font-medium border-b-2 whitespace-nowrap transition-colors ${
                    tab === t.id
                      ? 'border-[#4A235A] text-[#4A235A]'
                      : 'border-transparent text-[#6E5F77]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {tab === 'specs' && (
              <dl className="divide-y divide-[#3A2B42]/8 text-[13.5px]">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#6E5F77]">دسته‌بندی</dt>
                  <dd className="font-medium text-[#1E1126]">{category?.name}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#6E5F77]">جنس پارچه</dt>
                  <dd className="font-medium text-[#1E1126] text-end">{product.fabric}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#6E5F77]">تنوع رنگ</dt>
                  <dd className="font-medium text-[#1E1126]">
                    {product.colors.map((c) => c.name).join(' · ')}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#6E5F77]">سایزبندی</dt>
                  <dd className="font-medium text-[#1E1126]">{product.sizes.join(' · ')}</dd>
                </div>
              </dl>
            )}

            {tab === 'care' && (
              <p className="text-[14px] leading-[1.95] text-[#3A2B42]">{product.careNote}</p>
            )}

            {tab === 'reviews' && (
              <div className="space-y-5">
                {localReviews.length === 0 ? (
                  <p className="text-[13.5px] text-[#6E5F77]">
                    هنوز دیدگاهی ثبت نشده است. نخستین نظر را شما بنویسید!
                  </p>
                ) : (
                  <div className="space-y-3">
                    {localReviews.map((rev) => (
                      <div key={rev.id} className="p-4 rounded-2xl bg-[#FAF8FC] space-y-1.5">
                        <div className="flex items-center justify-between text-[12.5px]">
                          <strong className="text-[#1E1126]">{rev.name}</strong>
                          <span className="text-[#6E5F77]">{rev.date}</span>
                        </div>
                        <p className="text-[13.5px] text-[#3A2B42] leading-[1.85]">{rev.comment}</p>
                      </div>
                    ))}
                  </div>
                )}

                <form onSubmit={handleReviewSubmit} className="pt-4 border-t border-[#3A2B42]/10 space-y-3">
                  <p className="text-[13px] font-semibold text-[#1E1126]">ثبت دیدگاه جدید</p>
                  <input
                    type="text"
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    placeholder="نام شما"
                    className="w-full h-10 px-3.5 rounded-lg bg-[#FAF8FC] border border-[#3A2B42]/14 outline-none focus:border-[#4A235A]"
                  />
                  <textarea
                    rows={3}
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    placeholder="تجربه خود از جنس، ایستایی و رنگ این اثر را بنویسید..."
                    className="w-full p-3.5 rounded-lg bg-[#FAF8FC] border border-[#3A2B42]/14 outline-none focus:border-[#4A235A] resize-none"
                  />
                  <button
                    type="submit"
                    className="h-10 px-5 rounded-lg bg-[#4A235A] text-white text-[13px] font-medium"
                  >
                    ارسال دیدگاه
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 mt-16 lg:mt-24">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[12px] font-medium text-[#7D5E26] mb-1">پیشنهاد استایل</p>
            <h2 className="font-editorial text-[26px] lg:text-[34px] text-[#1E1126]">
              تکمیل استایل شما
            </h2>
          </div>
          <button
            type="button"
            onClick={() => goShop('all')}
            className="text-[13px] font-medium text-[#4A235A] hover:underline"
          >
            همه آثار ←
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {related.map((p, idx) => (
            <ProductCard key={p.id} product={p} index={idx} />
          ))}
        </div>
      </section>
    </div>
  );
};
