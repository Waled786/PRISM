import type { Category, Product } from '../types';

export const categories: Category[] = [
  {
    id: 'cat-1',
    name: 'Apparel',
    slug: 'apparel',
    description: 'Considered pieces for everyday wear, made from premium materials.',
    image: 'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=800',
    productCount: 8,
  },
  {
    id: 'cat-2',
    name: 'Footwear',
    slug: 'footwear',
    description: 'Comfortable, durable shoes designed for movement and stillness.',
    image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800',
    productCount: 6,
  },
  {
    id: 'cat-3',
    name: 'Accessories',
    slug: 'accessories',
    description: 'The finishing touches — bags, belts, and essentials that last.',
    image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800',
    productCount: 5,
  },
  {
    id: 'cat-4',
    name: 'Home',
    slug: 'home',
    description: 'Objects for living, crafted with intention and restraint.',
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
    productCount: 4,
  },
];

const img = (url: string, alt: string) => ({ id: url, url, alt });

const baseProducts: Omit<Product, 'id' | 'slug' | 'images' | 'variants' | 'specifications' | 'reviews' | 'currency'>[] = [
  {
    name: 'Merino Wool Overshirt',
    price: 148,
    compareAtPrice: 190,
    category: 'Apparel',
    categoryId: 'cat-1',
    brand: 'Aurelin Studio',
    brandId: 'brand-1',
    rating: 4.8,
    reviewCount: 124,
    stock: 32,
    sku: 'APP-MW-001',
    tags: ['new', 'apparel', 'outerwear'],
    description:
      'A weightless merino overshirt cut for layering. Breathable, temperature-regulating, and soft against the skin — built to transition seamlessly between seasons.',
    isNew: true,
    isFeatured: true,
    createdAt: '2025-09-01',
  },
  {
    name: 'Organic Cotton Crewneck',
    price: 68,
    category: 'Apparel',
    categoryId: 'cat-1',
    brand: 'Aurelin Studio',
    brandId: 'brand-1',
    rating: 4.7,
    reviewCount: 312,
    stock: 120,
    sku: 'APP-OC-002',
    tags: ['bestseller', 'apparel', 'basics'],
    description:
      'Our signature crewneck in garment-dyed organic cotton. A relaxed silhouette with a structured collar — the foundation of a considered wardrobe.',
    isBestSeller: true,
    isFeatured: true,
    createdAt: '2025-06-15',
  },
  {
    name: 'Linen Relaxed Trousers',
    price: 98,
    compareAtPrice: 125,
    category: 'Apparel',
    categoryId: 'cat-1',
    brand: 'Field & Loom',
    brandId: 'brand-2',
    rating: 4.6,
    reviewCount: 87,
    stock: 54,
    sku: 'APP-LR-003',
    tags: ['apparel', 'bottoms'],
    description:
      'Breathable European flax linen tailored into a relaxed, drape-forward trouser. Pre-washed for softness, designed to wear beautifully over time.',
    createdAt: '2025-07-20',
  },
  {
    name: 'Cashmere Crew Sweater',
    price: 220,
    category: 'Apparel',
    categoryId: 'cat-1',
    brand: 'Northwind',
    brandId: 'brand-3',
    rating: 4.9,
    reviewCount: 201,
    stock: 18,
    sku: 'APP-CC-004',
    tags: ['bestseller', 'apparel', 'knitwear'],
    description:
      'Grade-A Mongolian cashmere knitted to a substantial 12-gauge. Exceptionally soft, warm, and enduring — an heirloom-quality sweater.',
    isBestSeller: true,
    isFeatured: true,
    createdAt: '2025-08-10',
  },
  {
    name: 'Trail Running Sneaker',
    price: 165,
    category: 'Footwear',
    categoryId: 'cat-2',
    brand: 'Strideform',
    brandId: 'brand-4',
    rating: 4.7,
    reviewCount: 156,
    stock: 40,
    sku: 'FW-TR-005',
    tags: ['new', 'footwear', 'sneakers'],
    description:
      'A versatile trail-to-street sneaker with a responsive bio-foam midsole and grippy recycled rubber outsole. Lightweight, supportive, and quietly technical.',
    isNew: true,
    isFeatured: true,
    createdAt: '2025-09-15',
  },
  {
    name: 'Leather Chelsea Boot',
    price: 295,
    compareAtPrice: 350,
    category: 'Footwear',
    categoryId: 'cat-2',
    brand: 'Marcheur',
    brandId: 'brand-5',
    rating: 4.8,
    reviewCount: 98,
    stock: 22,
    sku: 'FW-LC-006',
    tags: ['footwear', 'boots'],
    description:
      'Hand-finished Italian leather Chelsea boots on a resoleable Goodyear-welt construction. A timeless silhouette that only improves with wear.',
    isFeatured: true,
    createdAt: '2025-05-01',
  },
  {
    name: 'Canvas Low-Top Sneaker',
    price: 95,
    category: 'Footwear',
    categoryId: 'cat-2',
    brand: 'Strideform',
    brandId: 'brand-4',
    rating: 4.5,
    reviewCount: 410,
    stock: 200,
    sku: 'FW-CL-007',
    tags: ['bestseller', 'footwear', 'sneakers'],
    description:
      'A clean low-top in heavyweight organic canvas with a natural rubber cup sole. Minimal, durable, and made to be lived in.',
    isBestSeller: true,
    createdAt: '2025-04-12',
  },
  {
    name: 'Suede Derby Shoe',
    price: 210,
    category: 'Footwear',
    categoryId: 'cat-2',
    brand: 'Marcheur',
    brandId: 'brand-5',
    rating: 4.6,
    reviewCount: 64,
    stock: 15,
    sku: 'FW-SD-008',
    tags: ['footwear', 'shoes'],
    description:
      'A soft suede derby on a flexible leather sole. Refined enough for tailoring, relaxed enough for denim — the smart-casual anchor.',
    createdAt: '2025-06-30',
  },
  {
    name: 'Full-Grain Leather Tote',
    price: 285,
    compareAtPrice: 340,
    category: 'Accessories',
    categoryId: 'cat-3',
    brand: 'Carré',
    brandId: 'brand-6',
    rating: 4.9,
    reviewCount: 142,
    stock: 28,
    sku: 'ACC-LT-009',
    tags: ['new', 'accessories', 'bags'],
    description:
      'A structured tote in vegetable-tanned full-grain leather. Suede-lined with a laptop sleeve and brass hardware — it patinas gracefully.',
    isNew: true,
    isFeatured: true,
    createdAt: '2025-09-05',
  },
  {
    name: 'Woven Leather Belt',
    price: 85,
    category: 'Accessories',
    categoryId: 'cat-3',
    brand: 'Carré',
    brandId: 'brand-6',
    rating: 4.7,
    reviewCount: 76,
    stock: 60,
    sku: 'ACC-WB-010',
    tags: ['accessories', 'belts'],
    description:
      'A hand-woven leather belt with a solid brass buckle. Adjustable and enduring — the kind of accessory that outlasts trends.',
    createdAt: '2025-05-22',
  },
  {
    name: 'Merino Beanie',
    price: 48,
    category: 'Accessories',
    categoryId: 'cat-3',
    brand: 'Northwind',
    brandId: 'brand-3',
    rating: 4.6,
    reviewCount: 189,
    stock: 140,
    sku: 'ACC-MB-011',
    tags: ['bestseller', 'accessories'],
    description:
      'A fine-gauge merino beanie that is warm without bulk. Lightweight, itch-free, and packable for everyday wear.',
    isBestSeller: true,
    createdAt: '2025-03-15',
  },
  {
    name: 'Ceramic Pour-Over Set',
    price: 72,
    compareAtPrice: 90,
    category: 'Home',
    categoryId: 'cat-4',
    brand: 'Kiln & Vessel',
    brandId: 'brand-7',
    rating: 4.8,
    reviewCount: 54,
    stock: 35,
    sku: 'HM-CP-012',
    tags: ['new', 'home', 'kitchen'],
    description:
      'A stoneware pour-over carafe and dripper, glazed by hand. Thermal-retaining, dishwasher-safe, and designed for a clean, balanced extraction.',
    isNew: true,
    isFeatured: true,
    createdAt: '2025-09-10',
  },
  {
    name: 'Linen Throw Blanket',
    price: 130,
    category: 'Home',
    categoryId: 'cat-4',
    brand: 'Field & Loom',
    brandId: 'brand-2',
    rating: 4.7,
    reviewCount: 43,
    stock: 25,
    sku: 'HM-LT-013',
    tags: ['home', 'textiles'],
    description:
      'A generously sized linen throw, stonewashed for a relaxed hand. Layered hems and a subtle texture that deepens with each wash.',
    createdAt: '2025-07-01',
  },
  {
    name: 'Soy Wax Candle, Cedar',
    price: 42,
    category: 'Home',
    categoryId: 'cat-4',
    brand: 'Kiln & Vessel',
    brandId: 'brand-7',
    rating: 4.5,
    reviewCount: 221,
    stock: 180,
    sku: 'HM-SC-014',
    tags: ['bestseller', 'home'],
    description:
      'A clean-burning soy wax candle with notes of cedar, vetiver, and a whisper of smoke. 55-hour burn time in a reusable glass vessel.',
    isBestSeller: true,
    createdAt: '2025-02-18',
  },
];

const imagePools: Record<string, string[]> = {
  apparel: [
    'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=900',
    'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=900',
    'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=900',
    'https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=900',
  ],
  footwear: [
    'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=900',
    'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=900',
    'https://images.pexels.com/photos/1456706/pexels-photo-1456706.jpeg?auto=compress&cs=tinysrgb&w=900',
    'https://images.pexels.com/photos/2421374/pexels-photo-2421374.jpeg?auto=compress&cs=tinysrgb&w=900',
  ],
  accessories: [
    'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=900',
    'https://images.pexels.com/photos/1306248/pexels-photo-1306248.jpeg?auto=compress&cs=tinysrgb&w=900',
    'https://images.pexels.com/photos/2065200/pexels-photo-2065200.jpeg?auto=compress&cs=tinysrgb&w=900',
    'https://images.pexels.com/photos/1192609/pexels-photo-1192609.jpeg?auto=compress&cs=tinysrgb&w=900',
  ],
  home: [
    'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=900',
    'https://images.pexels.com/photos/4202325/pexels-photo-4202325.jpeg?auto=compress&cs=tinysrgb&w=900',
    'https://images.pexels.com/photos/4202392/pexels-photo-4202392.jpeg?auto=compress&cs=tinysrgb&w=900',
    'https://images.pexels.com/photos/4202325/pexels-photo-4202325.jpeg?auto=compress&cs=tinysrgb&w=900',
  ],
};

function buildImages(catSlug: string, name: string) {
  const pool = imagePools[catSlug] ?? imagePools.apparel;
  return pool.slice(0, 4).map((url) => img(url, name));
}

function buildVariants(catSlug: string): Product['variants'] {
  if (catSlug === 'footwear') {
    return [
      { id: 'size', name: 'Size', value: '', options: ['7', '8', '9', '10', '11', '12'] },
      { id: 'color', name: 'Color', value: '', options: ['Black', 'Sand', 'Olive'] },
    ];
  }
  if (catSlug === 'apparel') {
    return [
      { id: 'size', name: 'Size', value: '', options: ['XS', 'S', 'M', 'L', 'XL'] },
      { id: 'color', name: 'Color', value: '', options: ['Ivory', 'Slate', 'Rust'] },
    ];
  }
  if (catSlug === 'accessories') {
    return [{ id: 'color', name: 'Color', value: '', options: ['Tan', 'Black', 'Cognac'] }];
  }
  return [];
}

const specTemplate: Product['specifications'] = [
  { label: 'Material', value: 'Premium, sustainably sourced' },
  { label: 'Origin', value: 'Responsibly made' },
  { label: 'Care', value: 'Follow included care guide' },
  { label: 'Warranty', value: '2-year quality guarantee' },
];

const sampleReviews: Product['reviews'] = [
  {
    id: 'r1',
    author: 'Jordan M.',
    rating: 5,
    date: '2025-08-12',
    title: 'Exceeded expectations',
    body: 'The quality is immediately apparent. Fit, finish, and feel are all top-tier — I will be ordering again.',
    verified: true,
  },
  {
    id: 'r2',
    author: 'Priya S.',
    rating: 4,
    date: '2025-07-30',
    title: 'Great value',
    body: 'Beautiful piece that wears well. Took one star off for slightly slow shipping, but the product itself is excellent.',
    verified: true,
  },
  {
    id: 'r3',
    author: 'Alex T.',
    rating: 5,
    date: '2025-07-02',
    title: 'My new everyday',
    body: 'I have worn this nearly every day since it arrived. Thoughtful design and genuinely premium materials.',
    verified: false,
  },
];

export const products: Product[] = baseProducts.map((p, i) => {
  const cat = categories.find((c) => c.id === p.categoryId)!;
  const slug = p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return {
    ...p,
    id: `prod-${i + 1}`,
    slug,
    currency: 'USD',
    images: buildImages(cat.slug, p.name),
    variants: buildVariants(cat.slug),
    specifications: specTemplate,
    reviews: sampleReviews,
  } as Product;
});

export const brands = Array.from(new Set(products.map((p) => p.brand))).map((name, i) => ({
  id: `brand-${i + 1}`,
  name,
  slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
}));

export const testimonials = [
  {
    id: 't1',
    author: 'Elena R.',
    role: 'Verified Buyer',
    quote:
      'Aurelin has quietly become my go-to. The quality is exceptional and everything is thoughtfully designed.',
    rating: 5,
  },
  {
    id: 't2',
    author: 'Marcus L.',
    role: 'Verified Buyer',
    quote:
      'I appreciate the restraint. No logos shouting, just beautiful pieces that last. Customer service was excellent too.',
    rating: 5,
  },
  {
    id: 't3',
    author: 'Sofia C.',
    role: 'Verified Buyer',
    quote:
      'From unboxing to wearing, the experience feels considered. This is how online shopping should feel.',
    rating: 4,
  },
];
