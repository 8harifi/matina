import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTS, SEED_ORDERS } from '../data/catalog';
import type {
  CartItem,
  CategorySlug,
  CheckoutDraft,
  ColorFamily,
  FabricGroup,
  FilterState,
  OrderRecord,
  Product,
  ToastItem,
  WishlistItem,
} from '../types/store';
import { calculateCartTotals, type CartTotals } from '../utils/pricing';
import { evaluatePromoCode } from '../utils/validation';

export type OverlayType =
  | null
  | 'search'
  | 'cart'
  | 'wishlist'
  | 'filter'
  | 'menu'
  | 'checkout'
  | 'tracking'
  | 'sizeGuide';

export const MAX_CATALOG_PRICE = 7_000_000;

export const DEFAULT_FILTERS: FilterState = {
  category: 'all',
  colorFamilies: [],
  fabricGroups: [],
  maxPrice: MAX_CATALOG_PRICE,
  inStockOnly: false,
  onSaleOnly: false,
  newOnly: false,
  sort: 'popular',
  searchQuery: '',
};

const DEFAULT_DRAFT: CheckoutDraft = {
  fullName: '',
  phone: '',
  province: 'تهران',
  city: 'تهران',
  address: '',
  postalCode: '',
  shippingMethod: 'pishtaz',
  paymentMethod: 'online',
  cardLastFour: '',
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

interface StoreContextValue {
  products: Product[];
  cart: CartItem[];
  giftWrap: boolean;
  giftNote: string;
  promoCode: string | null;
  cartTotals: CartTotals;
  cartPulse: number;
  wishlist: WishlistItem[];
  recentSearches: string[];
  filters: FilterState;
  orders: OrderRecord[];
  checkoutDraft: CheckoutDraft;
  activeOverlay: OverlayType;
  selectedProductId: string | null;
  sizeGuideOpen: boolean;
  sizeGuideTab: 'abaya' | 'scarf' | 'manto';
  trackingInitialCode: string;
  toasts: ToastItem[];
  addToCart: (product: Product, colorName?: string, size?: string, quantity?: number) => void;
  updateCartQty: (key: string, delta: number) => void;
  removeFromCart: (key: string, showUndo?: boolean) => void;
  setGiftWrap: (val: boolean) => void;
  setGiftNote: (val: string) => void;
  applyPromo: (code: string) => { valid: true } | { valid: false; error: string };
  removePromo: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  clearWishlist: () => void;
  addRecentSearch: (term: string) => void;
  clearRecentSearches: () => void;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  jumpToCategory: (category: CategorySlug | 'all') => void;
  toggleColorFilter: (family: ColorFamily) => void;
  toggleFabricFilter: (group: FabricGroup | 'all') => void;
  openOverlay: (overlay: OverlayType) => void;
  closeOverlay: () => void;
  openProductDetail: (productId: string) => void;
  closeProductDetail: () => void;
  openSizeGuide: (tab?: 'abaya' | 'scarf' | 'manto') => void;
  closeSizeGuide: () => void;
  openTracking: (code?: string) => void;
  setCheckoutDraft: React.Dispatch<React.SetStateAction<CheckoutDraft>>;
  placeOrder: () => OrderRecord;
  pushToast: (toast: Omit<ToastItem, 'id'>) => void;
  dismissToast: (id: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => safeRead('matina:v1:cart', []));
  const [giftWrap, setGiftWrap] = useState<boolean>(() => safeRead('matina:v1:giftWrap', false));
  const [giftNote, setGiftNote] = useState<string>(() => safeRead('matina:v1:giftNote', ''));
  const [promoCode, setPromoCode] = useState<string | null>(() => safeRead('matina:v1:promo', null));
  const [wishlist, setWishlist] = useState<WishlistItem[]>(() => safeRead('matina:v1:wishlist', []));
  const [recentSearches, setRecentSearches] = useState<string[]>(() =>
    safeRead('matina:v1:recent_searches', ['شال ابریشم یاسی', 'عبای مجلسی', 'مگنت حجاب'])
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() => safeRead('matina:v1:orders', []));
  const [checkoutDraft, setCheckoutDraft] = useState<CheckoutDraft>(() =>
    safeRead('matina:v1:checkout_draft', DEFAULT_DRAFT)
  );

  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [activeOverlay, setActiveOverlay] = useState<OverlayType>(null);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [sizeGuideTab, setSizeGuideTab] = useState<'abaya' | 'scarf' | 'manto'>('abaya');
  const [trackingInitialCode, setTrackingInitialCode] = useState('');
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [cartPulse, setCartPulse] = useState(0);

  useEffect(() => safeWrite('matina:v1:cart', cart), [cart]);
  useEffect(() => safeWrite('matina:v1:giftWrap', giftWrap), [giftWrap]);
  useEffect(() => safeWrite('matina:v1:giftNote', giftNote), [giftNote]);
  useEffect(() => safeWrite('matina:v1:promo', promoCode), [promoCode]);
  useEffect(() => safeWrite('matina:v1:wishlist', wishlist), [wishlist]);
  useEffect(() => safeWrite('matina:v1:recent_searches', recentSearches), [recentSearches]);
  useEffect(() => safeWrite('matina:v1:orders', orders), [orders]);
  useEffect(() => safeWrite('matina:v1:checkout_draft', checkoutDraft), [checkoutDraft]);

  // Body scroll lock when any overlay is open
  useEffect(() => {
    const locked = Boolean(activeOverlay || selectedProductId || sizeGuideOpen);
    document.body.style.overflow = locked ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeOverlay, selectedProductId, sizeGuideOpen]);

  // Escape key closes topmost layer cleanly
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (sizeGuideOpen) {
        setSizeGuideOpen(false);
      } else if (selectedProductId) {
        setSelectedProductId(null);
      } else if (activeOverlay) {
        setActiveOverlay(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sizeGuideOpen, selectedProductId, activeOverlay]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (toast: Omit<ToastItem, 'id'>) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-1), { ...toast, id }]);
      const duration = toast.actionLabel ? 4200 : 3200;
      window.setTimeout(() => dismissToast(id), duration);
    },
    [dismissToast]
  );

  const cartTotals = useMemo(
    () => calculateCartTotals(cart, PRODUCTS, giftWrap, promoCode, checkoutDraft.shippingMethod),
    [cart, giftWrap, promoCode, checkoutDraft.shippingMethod]
  );

  const addToCart = useCallback(
    (product: Product, colorName?: string, size?: string, quantity = 1) => {
      const chosenColor = product.colors.find((c) => c.name === colorName) || product.colors[0];
      const chosenSize = size || product.sizes[0];
      const key = `${product.id}__${chosenColor.name}__${chosenSize}`;

      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          const nextQty = Math.min(product.stock, existing.quantity + quantity);
          if (nextQty === existing.quantity) {
            pushToast({
              type: 'warning',
              message: `حداکثر موجودی این مدل ${new Intl.NumberFormat('fa-IR').format(product.stock)} عدد است.`,
            });
            return prev;
          }
          return prev.map((item) => (item.key === key ? { ...item, quantity: nextQty } : item));
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            colorName: chosenColor.name,
            colorHex: chosenColor.hex,
            size: chosenSize,
            quantity: Math.min(product.stock, quantity),
          },
        ];
      });

      setCartPulse((n) => n + 1);
      pushToast({
        type: 'success',
        message: `«${product.title}» به سبد خرید افزوده شد`,
        actionLabel: 'مشاهده سبد',
        onAction: () => {
          setSelectedProductId(null);
          setActiveOverlay('cart');
        },
      });
    },
    [pushToast]
  );

  const removeFromCart = useCallback(
    (key: string, showUndo = true) => {
      setCart((prev) => {
        const removed = prev.find((i) => i.key === key);
        if (removed && showUndo) {
          pushToast({
            type: 'info',
            message: 'محصول از سبد خرید حذف شد',
            actionLabel: 'بازگردانی',
            onAction: () => {
              setCart((curr) => (curr.some((c) => c.key === removed.key) ? curr : [...curr, removed]));
            },
          });
        }
        return prev.filter((i) => i.key !== key);
      });
    },
    [pushToast]
  );

  const updateCartQty = useCallback(
    (key: string, delta: number) => {
      const target = cart.find((i) => i.key === key);
      if (!target) return;
      const product = PRODUCTS.find((p) => p.id === target.productId);
      const maxStock = product?.stock ?? 10;
      const next = target.quantity + delta;
      if (next <= 0) {
        removeFromCart(key, true);
        return;
      }
      if (next > maxStock) {
        pushToast({
          type: 'warning',
          message: `حداکثر موجودی این محصول ${new Intl.NumberFormat('fa-IR').format(maxStock)} عدد است.`,
        });
        return;
      }
      setCart((prev) => prev.map((i) => (i.key === key ? { ...i, quantity: next } : i)));
    },
    [cart, pushToast, removeFromCart]
  );

  const applyPromo = useCallback(
    (rawCode: string) => {
      const res = evaluatePromoCode(rawCode, cartTotals.subtotal);
      if (!res.valid) return { valid: false as const, error: res.error };
      setPromoCode(res.code);
      pushToast({
        type: 'success',
        message: `کد تخفیف ${res.code} با موفقیت اعمال شد`,
      });
      return { valid: true as const };
    },
    [cartTotals.subtotal, pushToast]
  );

  const removePromo = useCallback(() => {
    setPromoCode(null);
    pushToast({ type: 'info', message: 'کد تخفیف حذف شد' });
  }, [pushToast]);

  const isWishlisted = useCallback(
    (productId: string) => wishlist.some((w) => w.productId === productId),
    [wishlist]
  );

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.some((w) => w.productId === productId);
        if (exists) {
          pushToast({ type: 'info', message: 'از لیست علاقه‌مندی حذف شد' });
          return prev.filter((w) => w.productId !== productId);
        }
        pushToast({
          type: 'success',
          message: 'به لیست علاقه‌مندی افزوده شد',
          actionLabel: 'مشاهده',
          onAction: () => {
            setSelectedProductId(null);
            setActiveOverlay('wishlist');
          },
        });
        return [{ productId, savedAt: Date.now() }, ...prev];
      });
    },
    [pushToast]
  );

  const clearWishlist = useCallback(() => {
    setWishlist([]);
    pushToast({ type: 'info', message: 'لیست علاقه‌مندی پاک‌سازی شد' });
  }, [pushToast]);

  const addRecentSearch = useCallback((term: string) => {
    const clean = term.trim();
    if (!clean) return;
    setRecentSearches((prev) => [clean, ...prev.filter((t) => t !== clean)].slice(0, 6));
  }, []);

  const clearRecentSearches = useCallback(() => setRecentSearches([]), []);

  const resetFilters = useCallback(() => setFilters(DEFAULT_FILTERS), []);

  const jumpToCategory = useCallback((category: CategorySlug | 'all') => {
    setFilters((prev) => ({ ...prev, category, searchQuery: '' }));
    const el = document.getElementById('catalog');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const toggleColorFilter = useCallback((family: ColorFamily) => {
    setFilters((prev) => ({
      ...prev,
      colorFamilies: prev.colorFamilies.includes(family)
        ? prev.colorFamilies.filter((c) => c !== family)
        : [...prev.colorFamilies, family],
    }));
  }, []);

  const toggleFabricFilter = useCallback((group: FabricGroup | 'all') => {
    if (group === 'all') {
      setFilters((prev) => ({ ...prev, fabricGroups: [] }));
      return;
    }
    setFilters((prev) => ({
      ...prev,
      fabricGroups: prev.fabricGroups.includes(group)
        ? prev.fabricGroups.filter((g) => g !== group)
        : [group],
    }));
  }, []);

  const openOverlay = useCallback((overlay: OverlayType) => {
    setActiveOverlay(overlay);
  }, []);

  const closeOverlay = useCallback(() => {
    setActiveOverlay(null);
  }, []);

  const openProductDetail = useCallback((productId: string) => {
    setSelectedProductId(productId);
  }, []);

  const closeProductDetail = useCallback(() => {
    setSelectedProductId(null);
  }, []);

  const openSizeGuide = useCallback((tab: 'abaya' | 'scarf' | 'manto' = 'abaya') => {
    setSizeGuideTab(tab);
    setSizeGuideOpen(true);
  }, []);

  const closeSizeGuide = useCallback(() => setSizeGuideOpen(false), []);

  const openTracking = useCallback((code = '') => {
    setTrackingInitialCode(code);
    setActiveOverlay('tracking');
  }, []);

  const placeOrder = useCallback((): OrderRecord => {
    const suffix = String(Math.floor(10000 + Math.random() * 89999));
    const trackingCode = `MTN-${suffix}`;
    const today = new Intl.DateTimeFormat('fa-IR').format(new Date());

    const orderItems = cart
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        if (!product) return null;
        return {
          title: product.title,
          colorName: item.colorName,
          size: item.size,
          quantity: item.quantity,
          unitPrice: product.price,
          image: product.colors.find((c) => c.name === item.colorName)?.image || product.images[0],
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));

    const record: OrderRecord = {
      trackingCode,
      createdAt: today,
      status: 'preparing',
      customer: {
        fullName: checkoutDraft.fullName,
        phone: checkoutDraft.phone,
        province: checkoutDraft.province,
        city: checkoutDraft.city,
        address: checkoutDraft.address,
      },
      shippingMethod: checkoutDraft.shippingMethod,
      paymentMethod: checkoutDraft.paymentMethod,
      items: orderItems,
      giftWrap,
      giftNote: giftNote || undefined,
      promoCode: promoCode || undefined,
      subtotal: cartTotals.subtotal,
      discountAmount: cartTotals.discountAmount,
      shippingFee: cartTotals.shippingFee,
      giftWrapFee: cartTotals.giftWrapFee,
      total: cartTotals.total,
    };

    setOrders((prev) => [record, ...prev]);
    setCart([]);
    setGiftWrap(false);
    setGiftNote('');
    setPromoCode(null);
    setCheckoutDraft(DEFAULT_DRAFT);
    return record;
  }, [cart, cartTotals, checkoutDraft, giftNote, giftWrap, promoCode]);

  const allOrders = useMemo(() => [...orders, ...SEED_ORDERS], [orders]);

  return (
    <StoreContext.Provider
      value={{
        products: PRODUCTS,
        cart,
        giftWrap,
        giftNote,
        promoCode,
        cartTotals,
        cartPulse,
        wishlist,
        recentSearches,
        filters,
        orders: allOrders,
        checkoutDraft,
        activeOverlay,
        selectedProductId,
        sizeGuideOpen,
        sizeGuideTab,
        trackingInitialCode,
        toasts,
        addToCart,
        updateCartQty,
        removeFromCart,
        setGiftWrap,
        setGiftNote,
        applyPromo,
        removePromo,
        toggleWishlist,
        isWishlisted,
        clearWishlist,
        addRecentSearch,
        clearRecentSearches,
        setFilters,
        resetFilters,
        jumpToCategory,
        toggleColorFilter,
        toggleFabricFilter,
        openOverlay,
        closeOverlay,
        openProductDetail,
        closeProductDetail,
        openSizeGuide,
        closeSizeGuide,
        openTracking,
        setCheckoutDraft,
        placeOrder,
        pushToast,
        dismissToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
