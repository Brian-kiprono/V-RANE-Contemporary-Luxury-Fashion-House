export type ImageTreatment = 'default' | 'monochrome' | 'warm-stone';

export interface MediaAsset {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  objectPosition?: string;
  treatment?: ImageTreatment;
  aspectRatio?: '16:9' | '4:3' | '3:4' | '1:1';
}

export interface ProductColor {
  name: string;
  hex: string;
}

export type ProductDepartment = 'women' | 'men' | 'accessories';

export type ProductCategory =
  | 'Outerwear'
  | 'Tailoring'
  | 'Knitwear'
  | 'Trousers'
  | 'Dresses'
  | 'Bags'
  | 'Leather Goods'
  | 'Accessories';

export type ProductAvailability = 'In Stock' | 'Limited Edition' | 'Waitlist';

export interface Product {
  id: string;
  slug: string;
  reference: string;
  name: string;
  department: ProductDepartment;
  category: ProductCategory;
  collectionSlug: string;
  price: number;
  currency: 'EUR';
  shortDescription: string;
  editorialNote: string;
  images: MediaAsset[];
  colors: ProductColor[];
  sizes: string[];
  availability: ProductAvailability;
  featured: boolean;
  isNew: boolean;
  details: string[];
  materials: string;
  care: string;
  origin: string;
  relatedIds: string[];
}

export interface Collection {
  id: string;
  slug: string;
  name: string;
  season: string;
  subtitle: string;
  description: string;
  heroImage: MediaAsset;
  secondaryImage: MediaAsset;
  productSlugs: string[];
}

export type JournalCategory = 'Fashion' | 'Architecture' | 'Craftsmanship' | 'Photography';

export interface JournalArticle {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: JournalCategory;
  author: string;
  authorRole: string;
  publishedAt: string;
  readTime: string;
  coverImage: MediaAsset;
  secondaryImage: MediaAsset;
  excerpt: string;
  pullQuote: string;
  body: string[];
  figureCaption: string;
  relatedSlugs: string[];
}

export interface LookbookPlate {
  id: string;
  plateNumber: string;
  title: string;
  season: string;
  location: string;
  image: MediaAsset;
  notes: string;
  featuredProductSlugs: string[];
}

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  reference: string;
  price: number;
  color: ProductColor;
  size: string;
  quantity: number;
  image: MediaAsset;
}

export interface DemoOrder {
  id: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  recipientName: string;
  city: string;
  country: string;
  isDemo: true;
}

export interface LocalClientProfile {
  name: string;
  email: string;
  preferredCurrency: 'EUR' | 'USD' | 'GBP';
  savedAt: string;
}
