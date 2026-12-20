export type CategorySlug =
  | 'silk-shawls'
  | 'satin-scarves'
  | 'abaya-chador'
  | 'manto-sets'
  | 'maghnaeh-underscarf'
  | 'accessories';

export type ColorFamily =
  | 'plum'
  | 'lilac'
  | 'ivory'
  | 'champagne'
  | 'black';

export type FabricGroup =
  | 'silk'
  | 'satin'
  | 'crepe'
  | 'jacquard'
  | 'modal'
  | 'metal';

export type ProductBadge = 'جدید' | 'پرفروش' | 'محدود' | 'تخفیف' | null;

export type SortOption = 'popular' | 'newest' | 'price-asc' | 'price-desc';

export interface ProductColor {
  name: string;
  hex: string;
  family: ColorFamily;
  image?: string;
  filterCss?: string;
}

export interface Product {
  id: string;
  title: string;
  subtitle: string;
  categorySlug: CategorySlug;
  price: number;
  compareAtPrice?: number;
  badge: ProductBadge;
  fabric: string;
  fabricGroup: FabricGroup;
  sizes: string[];
  colors: ProductColor[];
  stock: number;
  rating: number;
  reviewCount: number;
  description: string;
  careNote: string;
  tags: string[];
  images: string[];
  createdAt: string;
  popularity: number;
}

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  shortName: string;
  descriptor: string;
  image: string;
  count: number;
}

export interface CartItem {
  key: string;
  productId: string;
  colorName: string;
  colorHex: string;
  size: string;
  quantity: number;
}

export interface WishlistItem {
  productId: string;
  savedAt: number;
}

export interface FilterState {
  category: CategorySlug | 'all';
  colorFamilies: ColorFamily[];
  fabricGroups: FabricGroup[];
  maxPrice: number;
  inStockOnly: boolean;
  onSaleOnly: boolean;
  newOnly: boolean;
  sort: SortOption;
  searchQuery: string;
}

export interface CheckoutDraft {
  fullName: string;
  phone: string;
  province: string;
  city: string;
  address: string;
  postalCode: string;
  shippingMethod: 'pishtaz' | 'express';
  paymentMethod: 'online' | 'card-to-card';
  cardLastFour: string;
}

export interface OrderRecord {
  trackingCode: string;
  createdAt: string;
  status: 'placed' | 'preparing' | 'shipped' | 'delivered';
  customer: Pick<CheckoutDraft, 'fullName' | 'phone' | 'province' | 'city' | 'address'>;
  shippingMethod: 'pishtaz' | 'express';
  paymentMethod: 'online' | 'card-to-card';
  items: Array<{
    title: string;
    colorName: string;
    size: string;
    quantity: number;
    unitPrice: number;
    image: string;
  }>;
  giftWrap: boolean;
  giftNote?: string;
  promoCode?: string;
  subtotal: number;
  discountAmount: number;
  shippingFee: number;
  giftWrapFee: number;
  total: number;
}

export interface ToastItem {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}
