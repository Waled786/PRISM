export type ID = string;

export interface Category {
  id: ID;
  name: string;
  slug: string;
  description: string;
  image: string;
  productCount: number;
}

export interface Brand {
  id: ID;
  name: string;
  slug: string;
}

export interface ProductImage {
  id: ID;
  url: string;
  alt: string;
}

export interface ProductVariant {
  id: ID;
  name: string;
  value: string;
  options: string[];
}

export interface ProductReview {
  id: ID;
  author: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  verified: boolean;
}

export interface Product {
  id: ID;
  name: string;
  slug: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  currency: string;
  category: string;
  categoryId: ID;
  brand: string;
  brandId: ID;
  images: ProductImage[];
  variants: ProductVariant[];
  rating: number;
  reviewCount: number;
  stock: number;
  sku: string;
  tags: string[];
  specifications: { label: string; value: string }[];
  reviews: ProductReview[];
  isNew?: boolean;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  createdAt: string;
}

export interface CartItem {
  productId: ID;
  name: string;
  slug: string;
  price: number;
  image: string;
  variant: Record<string, string>;
  quantity: number;
  stock: number;
}

export interface Address {
  fullName: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
}

export interface OrderSummary {
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
}
