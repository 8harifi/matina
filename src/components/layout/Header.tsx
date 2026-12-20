import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, Search, Heart, ShoppingBag, PackageSearch } from 'lucide-react';
import { BRAND } from '../../data/catalog';
import { useStore } from '../../store/StoreContext';
import { useRouter } from '../../store/RouterContext';
import { toPersianDigits } from '../../utils/persian';
import { ScrollProgressThread } from '../motion/ScrollProgressThread';

export const BrandLogo: React.FC<{ light?: boolean; compact?: boolean }> = ({
  light = false,
  compact = false,
}) => (
  <span className="inline-flex flex-col items-center leading-none select-none">
    <span className="flex items-center gap-1.5">
      <span
        className={`font-editorial font-bold ${
          compact ? 'text-[22px]' : 'text-[26px] lg:text-[30px]'
        } ${light ? 'text-[#F8F4F0]' : 'text-[#1E1126]'}`}
        style={{ lineHeight: 1.05 }}
      >
        {BRAND.nameFa}
      </span>
      <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] translate-y-0.5 shrink-0" />
    </span>
    {!compact && (
      <span
        className={`brand-monogram text-[8.5px] lg:text-[9px] mt-0.5 ${
          light ? 'text-[#E2C992]/85' : 'text-[#6B4C7A]'
        }`}
      >
        {BRAND.nameEn}
      </span>
    )}
  </span>
);

export const Header: React.FC = () => {
  const { cartTotals, cartPulse, wishlist, openOverlay, openTracking } = useStore();
  const { route, goHome, goShop, goStory } = useRouter();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'خانه', active: route.page === 'home', onClick: goHome },
    { label: 'فروشگاه', active: route.page === 'shop', onClick: () => goShop('all') },
    { label: 'عبا و چادر', active: false, onClick: () => goShop('abaya-chador') },
    { label: 'ست شومیز و وست', active: false, onClick: () => goShop('manto-sets') },
    { label: 'مانتو مزونی', active: false, onClick: () => goShop('satin-scarves') },
    { label: 'داستان متینا', active: route.page === 'story', onClick: goStory },
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/92 backdrop-blur-xl border-b border-[#3A2B42]/10 shadow-[0_8px_28px_-20px_rgba(30,17,38,0.28)]'
          : 'bg-[#FAF8FC]/92 backdrop-blur-md border-b border-[#3A2B42]/6'
      }`}
    >
      <ScrollProgressThread />
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 h-14 lg:h-[78px] flex items-center justify-between gap-4">
        {/* Right (Start in RTL): Mobile Menu / Desktop Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            aria-label="منوی فروشگاه"
            onClick={() => openOverlay('menu')}
            className="lg:hidden w-11 h-11 -ms-2 rounded-full flex items-center justify-center text-[#1E1126] hover:bg-[#EFE9F5] transition-colors"
          >
            <Menu className="w-5 h-5" strokeWidth={1.6} />
          </button>

          <button
            type="button"
            onClick={goHome}
            className="hidden lg:inline-flex focus-visible:rounded-md"
            aria-label="صفحه اصلی متینا"
          >
            <BrandLogo />
          </button>
        </div>

        {/* Center: Mobile Brand / Desktop Navigation */}
        <button
          type="button"
          onClick={goHome}
          aria-label="صفحه اصلی متینا"
          className="lg:hidden absolute start-1/2 translate-x-1/2"
        >
          <BrandLogo compact />
        </button>

        <nav aria-label="منوی اصلی" className="hidden lg:flex items-center gap-7 xl:gap-8">
          {navLinks.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className={`group relative py-2 text-[14px] transition-colors whitespace-nowrap ${
                item.active
                  ? 'text-[#4A235A] font-semibold'
                  : 'text-[#3A2B42] font-medium hover:text-[#4A235A]'
              }`}
            >
              {item.label}
              <span
                className={`absolute bottom-1 inset-x-0 h-[1.5px] bg-[#4A235A] transition-transform duration-300 origin-center ${
                  item.active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}
              />
            </button>
          ))}
        </nav>

        {/* Left (End in RTL): Actions */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            aria-label="جستجو"
            onClick={() => openOverlay('search')}
            className="w-10 h-10 lg:w-11 lg:h-11 rounded-full flex items-center justify-center text-[#1E1126] hover:bg-[#EFE9F5] transition-colors"
          >
            <Search className="w-[19px] h-[19px]" strokeWidth={1.6} />
          </button>

          <button
            type="button"
            aria-label="پیگیری سفارش"
            onClick={() => openTracking('')}
            className="hidden lg:flex w-11 h-11 rounded-full items-center justify-center text-[#1E1126] hover:bg-[#EFE9F5] transition-colors"
            title="پیگیری سفارش"
          >
            <PackageSearch className="w-[19px] h-[19px]" strokeWidth={1.6} />
          </button>

          <button
            type="button"
            aria-label="لیست علاقه‌مندی"
            onClick={() => openOverlay('wishlist')}
            className="hidden lg:flex relative w-11 h-11 rounded-full items-center justify-center text-[#1E1126] hover:bg-[#EFE9F5] transition-colors"
          >
            <Heart className="w-[19px] h-[19px]" strokeWidth={1.6} />
            {wishlist.length > 0 && (
              <span className="num-tabular absolute top-1.5 end-1.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#6B4C7A] text-white text-[10px] font-medium flex items-center justify-center">
                {toPersianDigits(wishlist.length)}
              </span>
            )}
          </button>

          <button
            type="button"
            aria-label="سبد خرید"
            onClick={() => openOverlay('cart')}
            className="relative w-10 h-10 lg:w-11 lg:h-11 -me-1 rounded-full flex items-center justify-center text-[#1E1126] hover:bg-[#EFE9F5] transition-colors"
          >
            <ShoppingBag className="w-[19px] h-[19px]" strokeWidth={1.6} />
            {cartTotals.itemCount > 0 && (
              <motion.span
                key={cartPulse}
                initial={{ scale: 0.7 }}
                animate={{ scale: [1.32, 1] }}
                transition={{ duration: 0.3 }}
                className="num-tabular absolute top-1 end-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#4A235A] text-[#F8F4F0] text-[10px] font-medium flex items-center justify-center shadow-sm"
              >
                {toPersianDigits(cartTotals.itemCount)}
              </motion.span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
