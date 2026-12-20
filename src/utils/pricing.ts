import type { CartItem, Product } from '../types/store';

export const FREE_SHIPPING_THRESHOLD = 2_500_000;
export const GIFT_WRAP_FEE = 150_000;
export const PISHTAZ_FEE = 95_000;
export const EXPRESS_FEE = 150_000;

export const PROMO_CODES: Record<string, { percent: number; minSubtotal: number; label: string }> = {
  MATINA10: {
    percent: 10,
    minSubtotal: 0,
    label: '۱۰٪ هدیه خوش‌آمدگویی',
  },
  VIP20: {
    percent: 20,
    minSubtotal: 3_000_000,
    label: '۲۰٪ تخفیف باشگاه ویژه',
  },
};

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  discountAmount: number;
  discountPercent: number;
  giftWrapFee: number;
  shippingFee: number;
  total: number;
  freeShippingRemaining: number;
  freeShippingProgress: number;
  qualifiesFreeShipping: boolean;
}

export function calculateCartTotals(
  items: CartItem[],
  products: Product[],
  giftWrap: boolean,
  promoCode: string | null,
  shippingMethod: 'pishtaz' | 'express' = 'pishtaz'
): CartTotals {
  let itemCount = 0;
  let subtotal = 0;

  for (const item of items) {
    const product = products.find((p) => p.id === item.productId);
    if (!product) continue;
    itemCount += item.quantity;
    subtotal += product.price * item.quantity;
  }

  let discountPercent = 0;
  let discountAmount = 0;
  if (promoCode && PROMO_CODES[promoCode]) {
    const rule = PROMO_CODES[promoCode];
    if (subtotal >= rule.minSubtotal) {
      discountPercent = rule.percent;
      discountAmount = Math.round((subtotal * rule.percent) / 100);
    }
  }

  const afterDiscount = Math.max(0, subtotal - discountAmount);
  const qualifiesFreeShipping = afterDiscount >= FREE_SHIPPING_THRESHOLD;
  const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount);
  const freeShippingProgress = Math.min(100, (afterDiscount / FREE_SHIPPING_THRESHOLD) * 100);

  const giftWrapFee = giftWrap && items.length > 0 ? GIFT_WRAP_FEE : 0;
  let shippingFee = 0;
  if (items.length > 0) {
    if (shippingMethod === 'express') {
      shippingFee = qualifiesFreeShipping ? 55_000 : EXPRESS_FEE;
    } else {
      shippingFee = qualifiesFreeShipping ? 0 : PISHTAZ_FEE;
    }
  }

  const total = afterDiscount + giftWrapFee + shippingFee;

  return {
    itemCount,
    subtotal,
    discountAmount,
    discountPercent,
    giftWrapFee,
    shippingFee,
    total,
    freeShippingRemaining,
    freeShippingProgress,
    qualifiesFreeShipping,
  };
}
