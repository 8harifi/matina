import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, Gift, Sparkles, Tag, Check } from 'lucide-react';
import { useStore } from '../../store/StoreContext';
import { GIFT_WRAP_FEE } from '../../utils/pricing';
import { formatToman, toPersianDigits } from '../../utils/persian';
import { SheetShell } from './SheetShell';

export const CartDrawer: React.FC = () => {
  const {
    activeOverlay,
    closeOverlay,
    openOverlay,
    cart,
    products,
    cartTotals,
    updateCartQty,
    removeFromCart,
    giftWrap,
    setGiftWrap,
    giftNote,
    setGiftNote,
    promoCode,
    applyPromo,
    removePromo,
    addToCart,
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState<string | null>(null);

  const open = activeOverlay === 'cart';

  // Suggest pearl accessory if not already in cart
  const crossSell = products.find(
    (p) => p.categorySlug === 'accessories' && !cart.some((c) => c.productId === p.id)
  );

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromo(promoInput);
    if (!res.valid) {
      setPromoError(res.error);
    } else {
      setPromoError(null);
      setPromoInput('');
    }
  };

  return (
    <SheetShell
      open={open}
      onClose={closeOverlay}
      variant="drawer-end"
      maxWidthClass="max-w-[440px]"
      ariaLabel="سبد خرید"
    >
      {/* Header */}
      <div className="px-5 py-4 border-b border-[#3A2B42]/10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="text-[16px] font-semibold text-[#1E1126]">سبد خرید شما</h3>
          {cartTotals.itemCount > 0 && (
            <span className="num-tabular px-2 py-0.5 rounded-full bg-[#EFE9F5] text-[#4A235A] text-[11.5px] font-medium">
              {toPersianDigits(cartTotals.itemCount)} کالا
            </span>
          )}
        </div>
        <button
          type="button"
          aria-label="بستن سبد خرید"
          onClick={closeOverlay}
          className="w-9 h-9 rounded-full hover:bg-[#EFE9F5] flex items-center justify-center text-[#3A2B42]"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Free Shipping Progress */}
      {cart.length > 0 && (
        <div className="px-5 py-3 bg-[#F3EFF7] border-b border-[#3A2B42]/8">
          <p className="text-[12.5px] text-[#3A2B42] mb-2 flex items-center gap-1.5">
            {cartTotals.qualifiesFreeShipping ? (
              <>
                <Sparkles className="w-4 h-4 text-[#2F5D50]" />
                <span className="font-medium text-[#2F5D50]">
                  تبریک! ارسال سفارش شما رایگان شد
                </span>
              </>
            ) : (
              <span className="num-tabular">
                تا ارسال رایگان فقط{' '}
                <strong className="text-[#4A235A]">{formatToman(cartTotals.freeShippingRemaining)} تومان</strong>{' '}
                باقی‌مانده
              </span>
            )}
          </p>
          <div className="h-1.5 w-full rounded-full bg-[#DFD3EA] overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${cartTotals.freeShippingProgress}%`,
                background: cartTotals.qualifiesFreeShipping
                  ? '#2F5D50'
                  : 'linear-gradient(270deg, #4A235A 0%, #C5A059 100%)',
              }}
            />
          </div>
        </div>
      )}

      {/* Body */}
      <div className="flex-1 overflow-y-auto px-5 no-scrollbar">
        {cart.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center py-16 px-4">
            <div className="w-16 h-16 rounded-full bg-[#EFE9F5] flex items-center justify-center text-[#6B4C7A] mb-4">
              <ShoppingBag className="w-7 h-7" strokeWidth={1.5} />
            </div>
            <p className="font-editorial text-[22px] text-[#1E1126] mb-1.5">
              سبد خرید شما خالی است
            </p>
            <p className="text-[13px] text-[#6E5F77] mb-6 max-w-[260px]">
              از میان شال‌های ابریشمی، عباهای مجلسی و اکسسوری‌های مرواریدی متینا انتخاب کنید.
            </p>
            <button
              type="button"
              onClick={() => {
                closeOverlay();
                document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="h-11 px-6 rounded-lg bg-[#4A235A] text-white text-[13.5px] font-medium hover:bg-[#381845] transition-colors"
            >
              مشاهده پرفروش‌ترین‌ها
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#3A2B42]/8">
            {cart.map((item) => {
              const product = products.find((p) => p.id === item.productId);
              if (!product) return null;
              const img =
                product.colors.find((c) => c.name === item.colorName)?.image || product.images[0];
              return (
                <div key={item.key} className="py-4 flex gap-3.5">
                  <img
                    src={img}
                    alt={product.title}
                    className="w-20 h-24 rounded-xl object-cover object-top shrink-0 bg-[#EFE9F5]"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h4 className="text-[13.5px] font-semibold text-[#1E1126] line-clamp-1">
                          {product.title}
                        </h4>
                        <p className="text-[11.5px] text-[#6E5F77] flex items-center gap-1.5 mt-0.5">
                          <span
                            className="w-2.5 h-2.5 rounded-full border border-black/15"
                            style={{ backgroundColor: item.colorHex }}
                          />
                          {item.colorName} · {item.size}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label="حذف از سبد"
                        onClick={() => removeFromCart(item.key, true)}
                        className="p-1.5 text-[#8F8098] hover:text-[#7F2B3F] transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="inline-flex items-center border border-[#3A2B42]/16 rounded-lg overflow-hidden h-8">
                        <button
                          type="button"
                          aria-label="افزایش تعداد"
                          onClick={() => updateCartQty(item.key, 1)}
                          className="w-8 h-full flex items-center justify-center hover:bg-[#EFE9F5] text-[#1E1126]"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                        <span className="num-tabular w-7 text-center text-[13px] font-medium">
                          {toPersianDigits(item.quantity)}
                        </span>
                        <button
                          type="button"
                          aria-label="کاهش تعداد"
                          onClick={() => updateCartQty(item.key, -1)}
                          className="w-8 h-full flex items-center justify-center hover:bg-[#EFE9F5] text-[#1E1126]"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="num-tabular text-[13.5px] font-semibold text-[#1E1126]">
                        {formatToman(product.price * item.quantity)}{' '}
                        <span className="text-[10.5px] font-normal text-[#6E5F77]">تومان</span>
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Gift Wrap Option */}
            <div className="py-4 space-y-2.5">
              <label className="flex items-start justify-between gap-3 cursor-pointer">
                <div className="flex items-start gap-2.5">
                  <Gift className="w-4 h-4 text-[#7D5E26] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[13px] font-medium text-[#1E1126]">
                      بسته‌بندی کادویی لوکس متینا
                    </p>
                    <p className="num-tabular text-[11.5px] text-[#6E5F77]">
                      جعبه سخت معطر و کارت تبریک (+ {formatToman(GIFT_WRAP_FEE)} تومان)
                    </p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={giftWrap}
                  onChange={(e) => setGiftWrap(e.target.checked)}
                  className="w-4.5 h-4.5 mt-1 accent-[#4A235A]"
                />
              </label>

              {giftWrap && (
                <input
                  type="text"
                  maxLength={100}
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  placeholder="متن دلخواه روی کارت هدیه (اختیاری)..."
                  className="w-full h-10 px-3 rounded-lg bg-[#FAF8FC] border border-[#3A2B42]/16 text-[13px] outline-none focus:border-[#4A235A]"
                />
              )}
            </div>

            {/* Promo Code */}
            <div className="py-4">
              {promoCode ? (
                <div className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-[#ECF3F0] border border-[#BDD3CA] text-[12.5px]">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#2F5D50]">
                    <Check className="w-4 h-4" />
                    کد {promoCode} اعمال شد ({toPersianDigits(cartTotals.discountPercent)}٪ تخفیف)
                  </span>
                  <button
                    type="button"
                    onClick={removePromo}
                    className="text-[#7F2B3F] font-medium hover:underline"
                  >
                    حذف
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyPromo} className="space-y-1.5">
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="w-3.5 h-3.5 text-[#8F8098] absolute top-1/2 -translate-y-1/2 start-3" />
                      <input
                        type="text"
                        dir="ltr"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="MATINA10"
                        className="w-full h-10 ps-9 pe-3 rounded-lg bg-[#FAF8FC] border border-[#3A2B42]/16 text-[13px] outline-none focus:border-[#4A235A] uppercase"
                      />
                    </div>
                    <button
                      type="submit"
                      className="h-10 px-4 rounded-lg bg-[#EFE9F5] hover:bg-[#DFD3EA] text-[#4A235A] text-[12.5px] font-semibold transition-colors"
                    >
                      اعمال کد
                    </button>
                  </div>
                  {promoError && <p className="text-[11.5px] text-[#7F2B3F]">{promoError}</p>}
                  <p className="text-[11px] text-[#8F8098]">
                    کدهای فعال: <span dir="ltr">MATINA10</span> (۱۰٪) ·{' '}
                    <span dir="ltr">VIP20</span> (بالای ۳ میلیون)
                  </p>
                </form>
              )}
            </div>

            {/* Cross-Sell Suggestion */}
            {crossSell && (
              <div className="py-4">
                <p className="text-[12px] font-medium text-[#7D5E26] mb-2.5">تکمیل استایل شما</p>
                <div className="flex items-center gap-3 p-2.5 rounded-xl bg-[#FAF8FC] border border-[#3A2B42]/10">
                  <img
                    src={crossSell.images[0]}
                    alt={crossSell.title}
                    className="w-12 h-14 rounded-lg object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[12.5px] font-medium text-[#1E1126] line-clamp-1">
                      {crossSell.title}
                    </p>
                    <p className="num-tabular text-[11.5px] text-[#4A235A]">
                      {formatToman(crossSell.price)} تومان
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => addToCart(crossSell, crossSell.colors[0].name, crossSell.sizes[0], 1)}
                    className="h-8 px-3 rounded-lg bg-[#4A235A] text-white text-[12px] font-medium shrink-0"
                  >
                    + افزودن
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer Totals */}
      {cart.length > 0 && (
        <div className="p-5 border-t border-[#3A2B42]/10 bg-[#FAF8FC] space-y-3 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          <div className="space-y-1.5 text-[13px]">
            <div className="flex justify-between text-[#5B4B64]">
              <span>جمع کل کالاها</span>
              <span className="num-tabular">{formatToman(cartTotals.subtotal)} تومان</span>
            </div>
            {cartTotals.giftWrapFee > 0 && (
              <div className="flex justify-between text-[#5B4B64]">
                <span>بسته‌بندی کادویی لوکس</span>
                <span className="num-tabular">{formatToman(cartTotals.giftWrapFee)} تومان</span>
              </div>
            )}
            {cartTotals.discountAmount > 0 && (
              <div className="flex justify-between text-[#2F5D50] font-medium">
                <span>تخفیف ({promoCode})</span>
                <span className="num-tabular">− {formatToman(cartTotals.discountAmount)} تومان</span>
              </div>
            )}
            <div className="flex justify-between text-[#5B4B64]">
              <span>هزینه ارسال (پست پیشتاز)</span>
              <span className="num-tabular">
                {cartTotals.shippingFee === 0 ? 'رایگان' : `${formatToman(cartTotals.shippingFee)} تومان`}
              </span>
            </div>
            <div className="flex justify-between items-baseline pt-2 border-t border-[#3A2B42]/10">
              <span className="font-semibold text-[#1E1126]">مبلغ قابل پرداخت</span>
              <span className="num-tabular text-[19px] font-bold text-[#4A235A]">
                {formatToman(cartTotals.total)}{' '}
                <span className="text-[12px] font-normal text-[#6E5F77]">تومان</span>
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => openOverlay('checkout')}
            className="btn-sheen w-full h-[52px] rounded-lg bg-[#4A235A] hover:bg-[#381845] text-[#F8F4F0] text-[14.5px] font-medium transition-colors"
          >
            ادامه و ثبت سفارش
          </button>
        </div>
      )}
    </SheetShell>
  );
};
