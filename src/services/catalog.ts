import { products as mockProducts, categories as mockCategories, brands as mockBrands } from '../data/mock';
import type { Product, Category, Brand } from '../types';

// Simulated async API layer. Swap these implementations for real HTTP calls
// (e.g. fetch / supabase) without touching UI components.
const latency = () => new Promise((r) => setTimeout(r, 250));

export async function getProducts(params?: {
  category?: string;
  search?: string;
  sort?: string;
  filter?: string;
}): Promise<Product[]> {
  await latency();
  let list = [...mockProducts];
  if (params?.category && params.category !== 'all') {
    list = list.filter((p) => p.category.toLowerCase() === params.category!.toLowerCase());
  }
  if (params?.search) {
    const q = params.search.toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.tags.some((t) => t.includes(q)),
    );
  }
  if (params?.filter === 'new') list = list.filter((p) => p.isNew);
  if (params?.filter === 'sale') list = list.filter((p) => p.compareAtPrice);
  if (params?.filter === 'bestseller') list = list.filter((p) => p.isBestSeller);

  switch (params?.sort) {
    case 'price-asc':
      list.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      list.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      list.sort((a, b) => b.rating - a.rating);
      break;
    case 'newest':
      list.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
      break;
  }
  return list;
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  await latency();
  return mockProducts.find((p) => p.slug === slug);
}

export async function getRelatedProducts(productId: string, limit = 4): Promise<Product[]> {
  await latency();
  const target = mockProducts.find((p) => p.id === productId);
  if (!target) return [];
  return mockProducts
    .filter((p) => p.id !== productId && p.categoryId === target.categoryId)
    .slice(0, limit);
}

export async function getCategories(): Promise<Category[]> {
  await latency();
  return mockCategories;
}

export async function getBrands(): Promise<Brand[]> {
  await latency();
  return mockBrands;
}

export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  await latency();
  return mockProducts.filter((p) => p.isFeatured).slice(0, limit);
}
