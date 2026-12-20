import React from 'react';
import { motion } from 'framer-motion';
import { Home, LayoutGrid, Search, Heart, ShoppingBag } from 'lucide-react';
import { useStore } from '../../store/StoreContext';
import { useRouter } from '../../store/RouterContext';
import { toPersianDigits } from '../../utils/persian';

export const MobileBottomNav: React.FC = () => {
  const { activeOverlay, selectedProductId, openOverlay, closeOverlay, cartTotals, cartPulse, wishlist } =
    useStore();
  const { route, goHome, goShop } = useRouter();

  // Hide when a modal/sheet is open so bottom CTAs have full room
  if (activeOverlay || selectedProductId) return null;

  const tabs = [
    {
      id: 'home',
      label: 'خانه',
      icon: Home,
      active: route.page === 'home' && !activeOverlay,
      onClick: () => {
        closeOverlay();
        goHome();
      },
    },
    {
      id: 'shop',
      label: 'فروشگاه',
      icon: LayoutGrid,
      active: route.page === 'shop',
      onClick: () => {
        closeOverlay();
        goShop('all');
      },
    },
    {
      id: 'search',
      label: 'جستجو',
      icon: Search,
      active: false,
      onClick: () => openOverlay('search'),
    },
    {
      id: 'wishlist',
      label: 'علاقه‌مندی',
      icon: Heart,
      active: false,
      badge: wishlist.length,
      onClick: () => openOverlay('wishlist'),
    },
    {
      id: 'cart',
      label: 'سبد خرید',
      icon: ShoppingBag,
      active: false,
      badge: cartTotals.itemCount,
      pulse: true,
      onClick: () => openOverlay('cart'),
    },
  ];

  return (
    <nav
      aria-label="ناوبری پایین موبایل"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-xl border-t border-[#3A2B42]/10 shadow-[0_-10px_30px_-16px_rgba(30,17,38,0.18)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5 h-[64px]">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={tab.onClick}
              className={`relative flex flex-col items-center justify-center gap-1 active:scale-95 transition-transform ${
                tab.active ? 'text-[#4A235A]' : 'text-[#6E5F77]'
              }`}
            >
              {tab.active && (
                <span className="absolute top-0 w-7 h-[2px] rounded-full bg-[#4A235A]" />
              )}
              <span className="relative">
                <Icon className="w-[20px] h-[20px]" strokeWidth={tab.active ? 2 : 1.6} />
                {typeof tab.badge === 'number' && tab.badge > 0 && (
                  <motion.span
                    key={tab.pulse ? cartPulse : tab.badge}
                    initial={{ scale: 0.75 }}
                    animate={{ scale: [1.28, 1] }}
                    transition={{ duration: 0.28 }}
                    className="num-tabular absolute -top-1.5 -end-2.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#4A235A] text-white text-[10px] font-medium flex items-center justify-center ring-2 ring-white"
                  >
                    {toPersianDigits(tab.badge)}
                  </motion.span>
                )}
              </span>
              <span className={`text-[10.5px] leading-none ${tab.active ? 'font-semibold' : 'font-normal'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
