import React from 'react';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../../store/StoreContext';
import { formatToman, toPersianDigits } from '../../utils/persian';
import { SheetShell } from './SheetShell';

export const WishlistDrawer: React.FC = () => {
  const {
    activeOverlay,
    closeOverlay,
    wishlist,
    products,
    toggleWishlist,
    clearWishlist,
    addToCart,
    openProductDetail,
  } = useStore();

  const open = activeOverlay === 'wishlist';

  return (
    <SheetShell
      open={open}
      onClose={closeOverlay}
      variant="drawer-end"
      maxWidthClass="max-w-[420px]"
      ariaLabel="لیست علاقه‌مندی"
    >
      <div className="px-5 py-4 border-b border-[#3A2B42]/10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="text-[16px] font-semibold text-[#1E1126]">علاقه‌مندی‌ها</h3>
          {wishlist.length > 0 && (
            <span className="num-tabular px-2 py-0.5 rounded-full bg-[#EFE9F5] text-[#4A235A] text-[11.5px] font-medium">
              {toPersianDigits(wishlist.length)}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {wishlist.length > 1 && (
            <button
              type="button"
              onClick={clearWishlist}
              className="text-[12px] text-[#7F2B3F] hover:underline"
            >
              پاک‌سازی
            </button>
          )}
          <button
            type="button"
            aria-label="بستن"
            onClick={closeOverlay}
            className="w-9 h-9 rounded-full hover:bg-[#EFE9F5] flex items-center justify-center text-[#3A2B42]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 no-scrollbar">
        {wishlist.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center py-16">
            <div className="w-16 h-16 rounded-full bg-[#EFE9F5] flex items-center justify-center text-[#6B4C7A] mb-4">
              <Heart className="w-7 h-7" strokeWidth={1.5} />
            </div>
            <p className="font-editorial text-[22px] text-[#1E1126] mb-1.5">
              لیست علاقه‌مندی شما خالی است
            </p>
            <p className="text-[13px] text-[#6E5F77] max-w-[260px]">
              روی آیکون قلب هر محصول بزنید تا در این بخش برای مقایسه و خرید سریع ذخیره شود.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#3A2B42]/8">
            {wishlist.map((entry) => {
              const product = products.find((p) => p.id === entry.productId);
              if (!product) return null;
              return (
                <div key={product.id} className="py-4 flex gap-3.5">
                  <button
                    type="button"
                    onClick={() => {
                      closeOverlay();
                      openProductDetail(product.id);
                    }}
                    className="w-20 h-24 rounded-xl overflow-hidden shrink-0 bg-[#EFE9F5]"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.title}
                      className="w-full h-full object-cover object-top"
                    />
                  </button>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <h4 className="text-[13.5px] font-semibold text-[#1E1126] line-clamp-1">
                        {product.title}
                      </h4>
                      <p className="num-tabular text-[13px] font-semibold text-[#4A235A] mt-1">
                        {formatToman(product.price)}{' '}
                        <span className="text-[11px] font-normal text-[#6E5F77]">تومان</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          if (product.sizes.length > 1) {
                            closeOverlay();
                            openProductDetail(product.id);
                          } else {
                            addToCart(product, product.colors[0].name, product.sizes[0], 1);
                            toggleWishlist(product.id);
                          }
                        }}
                        className="flex-1 h-9 rounded-lg bg-[#4A235A] hover:bg-[#381845] text-white text-[12px] font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>انتقال به سبد</span>
                      </button>
                      <button
                        type="button"
                        aria-label="حذف"
                        onClick={() => toggleWishlist(product.id)}
                        className="w-9 h-9 rounded-lg border border-[#3A2B42]/14 text-[#8F8098] hover:text-[#7F2B3F] flex items-center justify-center"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </SheetShell>
  );
};
