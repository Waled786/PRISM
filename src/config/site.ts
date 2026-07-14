export const config = {
  storeName: 'Aurelin',
  tagline: 'Modern Essentials',
  currency: 'USD',
  currencySymbol: '$',
  freeShippingThreshold: 75,
  taxRate: 0.08,
  supportEmail: 'support@aurelin.com',
  social: {
    twitter: 'https://twitter.com',
    instagram: 'https://instagram.com',
    github: 'https://github.com',
  },
  nav: [
    { label: 'New', to: '/products?filter=new' },
    { label: 'Shop All', to: '/products' },
    { label: 'Apparel', to: '/products?category=apparel' },
    { label: 'Footwear', to: '/products?category=footwear' },
    { label: 'Accessories', to: '/products?category=accessories' },
    { label: 'Home', to: '/products?category=home' },
  ],
} as const;

export const categories = [
  { name: 'Apparel', slug: 'apparel' },
  { name: 'Footwear', slug: 'footwear' },
  { name: 'Accessories', slug: 'accessories' },
  { name: 'Home', slug: 'home' },
] as const;
