export type ViewRoute = 'home' | 'shop' | 'product' | 'wishlist' | 'profile';

export type CategorySlug = 'All' | 'Dresses' | 'Outerwear' | 'Accessories' | 'Footwear' | 'Tailoring';

export type SizeOption = 'XS' | 'S' | 'M' | 'L';

export type ColorTone = 'ALL' | 'MONO' | 'OBSIDIAN' | 'IVORY';

export type FabricFilter = 'ALL' | 'WOOL' | 'SILK' | 'COTTON' | 'LEATHER';

export interface FilterState {
  category: CategorySlug;
  size: 'ALL' | SizeOption;
  color: ColorTone;
  fabric: FabricFilter;
  search: string;
}

export interface Product {
  id: string;
  title: string;
  subtitle: string;
  collectionLabel: string;
  price: number;
  category: Exclude<CategorySlug, 'All'>;
  fabricGroup: Exclude<FabricFilter, 'ALL'>;
  colorTone: Exclude<ColorTone, 'ALL'>;
  material: string;
  origin: string;
  description: string;
  sustainability: string;
  care: string;
  sizes: SizeOption[];
  primaryImage: string;
  galleryImages: string[];
  aspectHint: '4/5' | 'square' | '2/3' | '16/9' | '4/3' | '3/4';
  colSpanHint: 'wide-left' | 'offset-right' | 'tall-left' | 'wide-right' | 'square-left' | 'editorial-right';
  grayscale?: boolean;
  editionNote?: string;
  relatedIds: string[];
}

export interface CategoryItem {
  slug: Exclude<CategorySlug, 'All'>;
  label: string;
  image: string;
}

export interface BagItem {
  productId: string;
  size: SizeOption;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  date: string;
  items: Array<{
    productId: string;
    title: string;
    size: SizeOption;
    quantity: number;
    price: number;
    image: string;
  }>;
  total: number;
  recipient: string;
  city: string;
}
