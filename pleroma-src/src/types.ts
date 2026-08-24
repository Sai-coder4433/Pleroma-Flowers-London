export type CategoryType = 'All' | 'Roses' | 'Seasonal' | 'Subscriptions' | 'Gifts';

export type BouquetSize = 'Standard' | 'Deluxe' | 'Grand Luxe';

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  deluxePrice: number;
  grandPrice: number;
  category: CategoryType;
  rating: number;
  reviewsCount: number;
  image: string;
  secondaryImage?: string;
  badge?: string;
  scentProfile: string;
  stemsSummary: string[];
  description: string;
  careGuide: string;
  isBestSeller?: boolean;
  isSubscription?: boolean;
  colorPalette: string[];
}

export interface CartItem {
  product: Product;
  size: BouquetSize;
  quantity: number;
  giftMessage?: string;
  vaseOption?: boolean;
}

export interface LondonDistrict {
  code: string;
  area: string;
  deliveryTime: string;
  available: boolean;
}
