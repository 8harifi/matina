import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Plus, Eye } from 'lucide-react';
import type { Product } from '../../types/store';
import { useDeviceTier } from '../../hooks/useDeviceTier';
import { useStore } from '../../store/StoreContext';
import { useRouter } from '../../store/RouterContext';
import { EASE } from '../../lib/motion';
import { calcDiscountPercent, formatToman, toPersianDigits } from '../../utils/persian';
import { TiltCard3D } from '../motion/TiltCard3D';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, index = 0 }) => {
  const { openProductDetail, toggleWishlist, isWishlisted, addToCart } = useStore();
  const { goProduct } = useRouter();
  const { allow3DTilt } = useDeviceTier();
  const [activeColorIdx, setActiveColorIdx] = useState(0);

  const activeColor = product.colors[activeColorIdx] || product.colors[0];
  const primaryImg = activeColor.image || product.images[0];
  const secondaryImg = product.images[1] || primaryImg;
  const liked = isWishlisted(product.id);
  const discountPct = calcDiscountPercent(product.price, product.compareAtPrice);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (product.sizes.length > 1) {
      openProductDetail(product.id);
    } else {
      addToCart(product, activeColor.name, product.sizes[0], 1);
    }
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.stopPropagation();
    openProductDetail(product.id);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.52,
        delay: Math.min((index % 4) * 0.055, 0.22),
        ease: EASE.silk,
      }}
      className="group flex flex-col cursor-pointer"
      onClick={() => goProduct(product.id)}
    >
      {/* 3D Tilt Stage */}
      <TiltCard3D
        maxTilt={9}
        perspective={820}
        radiusClass="rounded-2xl"
        sheenColor="rgba(255, 250, 240, 0.42)"
        className="relative aspect-[3/4]"
      >
        <div className="absolute inset-0 rounded-2xl overflow-hidden bg-surface-elevated border border-[#3A2B42]/8 transition-shadow duration-500 group-hover:shadow-[0_20px_42px_-22px_rgba(30,17,38,0.3)]">
          <img
            src={primaryImg}
            alt={product.title}
            loading="lazy"
            style={activeColor.filterCss ? { filter: activeColor.filterCss } : undefined}
            className="absolute inset-0 w-full h-full object-cover object-top transition-all duration-700 ease-out group-hover:scale-[1.05]"
          />
          {!activeColor.filterCss && secondaryImg !== primaryImg && (
            <img
              src={secondaryImg}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="hidden lg:block absolute inset-0 w-full h-full object-cover object-top opacity-0 transition-opacity duration-700 group-hover:opacity-100"
            />
          )}
        </div>

        {/* Floating Top-Start Badges */}
        <div
          style={allow3DTilt ? { transform: 'translateZ(20px)' } : undefined}
          className="absolute top-2.5 start-2.5 sm:top-3 sm:start-3 flex flex-col gap-1.5 z-10 pointer-events-none"
        >
          {discountPct > 0 && (
            <span className="num-tabular px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#7F2B3F] text-white shadow-sm">
              {toPersianDigits(discountPct)}٪ تخفیف
            </span>
          )}
          {product.badge && product.badge !== 'تخفیف' && (
            <span
              className={`matina-badge-shimmer px-2.5 py-0.5 rounded-full text-[11px] font-medium backdrop-blur-sm shadow-sm ${
                product.badge === 'محدود'
                  ? 'bg-[#1F1129]/92 text-[#E2C992] border border-[#C5A059]/35'
                  : product.badge === 'جدید'
                  ? 'bg-white/92 text-[#4A235A]'
                  : 'bg-[#F6F0E3]/95 text-[#7D5E26]'
              }`}
            >
              {product.badge}
            </span>
          )}
          {product.stock <= 3 && product.stock > 0 && (
            <span className="num-tabular px-2.5 py-0.5 rounded-full text-[10.5px] font-medium bg-[#F9F2E4]/95 text-[#8C5E14] shadow-sm">
              تنها {toPersianDigits(product.stock)} عدد
            </span>
          )}
        </div>

        {/* Top-End Action Cluster (Wishlist + Quick View Modal) */}
        <div
          style={allow3DTilt ? { transform: 'translateZ(22px)' } : undefined}
          className="absolute top-2.5 end-2.5 sm:top-3 sm:end-3 flex flex-col gap-1.5 z-10"
        >
          <button
            type="button"
            aria-label={liked ? 'حذف از علاقه‌مندی' : 'افزودن به علاقه‌مندی'}
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            className="w-9 h-9 rounded-full bg-white/88 backdrop-blur-sm hover:bg-white flex items-center justify-center shadow-sm transition-transform active:scale-90"
          >
            <Heart
              className={`w-[17px] h-[17px] transition-colors ${
                liked ? 'fill-[#4A235A] text-[#4A235A]' : 'text-[#3A2B42]'
              }`}
              strokeWidth={1.6}
            />
          </button>

          <button
            type="button"
            aria-label="نمای سریع"
            title="نمای سریع"
            onClick={handleQuickView}
            className="hidden lg:flex w-9 h-9 rounded-full bg-white/88 backdrop-blur-sm hover:bg-[#4A235A] hover:text-white text-[#3A2B42] items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-all duration-300"
          >
            <Eye className="w-[16px] h-[16px]" strokeWidth={1.6} />
          </button>
        </div>

        {/* Mobile Quick Add Circle */}
        <button
          type="button"
          aria-label="افزودن به سبد خرید"
          onClick={handleQuickAdd}
          className="lg:hidden absolute bottom-2.5 end-2.5 w-10 h-10 rounded-full bg-[#1F1129]/92 text-[#F8F4F0] flex items-center justify-center shadow-lg active:scale-90 transition-transform z-10"
        >
          <Plus className="w-[18px] h-[18px]" strokeWidth={1.8} />
        </button>

        {/* Desktop Floating Hover Quick Add Bar */}
        <button
          type="button"
          style={allow3DTilt ? { transform: 'translateZ(24px)' } : undefined}
          onClick={handleQuickAdd}
          className="hidden lg:flex items-center justify-center gap-2 absolute inset-x-3 bottom-3 py-2.5 px-4 rounded-lg bg-white/94 backdrop-blur-md text-[#1E1126] hover:bg-[#4A235A] hover:text-white text-[13px] font-medium shadow-md translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-10"
        >
          <ShoppingBag className="w-4 h-4" strokeWidth={1.6} />
          <span>{product.sizes.length > 1 ? 'انتخاب سایز و خرید' : 'افزودن سریع به سبد'}</span>
        </button>
      </TiltCard3D>

      {/* Meta Area */}
      <div className="pt-3 sm:pt-3.5 flex flex-col gap-1.5 flex-1">
        <div className="flex items-center gap-1.5">
          {product.colors.map((color, idx) => (
            <button
              key={color.name}
              type="button"
              title={color.name}
              aria-label={`رنگ ${color.name}`}
              onClick={(e) => {
                e.stopPropagation();
                setActiveColorIdx(idx);
              }}
              className={`w-4 h-4 rounded-full border border-black/15 transition-all ${
                idx === activeColorIdx
                  ? 'ring-2 ring-[#4A235A] ring-offset-2 ring-offset-[#FAF8FC] scale-105'
                  : 'hover:scale-110'
              }`}
              style={{ backgroundColor: color.hex }}
            />
          ))}
          <span className="text-[11px] text-[#6E5F77] ms-1 truncate hidden sm:inline">
            {activeColor.name}
          </span>
        </div>

        <h3 className="text-[13.5px] sm:text-[14.5px] leading-[1.6] font-medium text-[#1E1126] group-hover:text-[#4A235A] transition-colors line-clamp-2 min-h-[2.8em]">
          {product.title}
        </h3>

        <div className="mt-auto flex items-baseline flex-wrap gap-x-2 gap-y-0.5">
          <span className="num-tabular text-[14.5px] sm:text-[15.5px] font-semibold text-[#1E1126]">
            {formatToman(product.price)}{' '}
            <span className="text-[11px] font-normal text-[#6E5F77]">تومان</span>
          </span>
          {product.compareAtPrice && (
            <span className="num-tabular text-[12px] text-[#8F8098] line-through">
              {formatToman(product.compareAtPrice)}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
};
