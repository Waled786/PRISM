import type { LowStockProduct } from '../../types/admin';

export const lowStockProducts: LowStockProduct[] = [
  {
    id: '1',
    name: 'Linen Oversized Shirt',
    sku: 'AUR-APP-0014',
    quantity: 3,
    stockLevel: 'critical',
  },
  {
    id: '2',
    name: 'Suede Desert Boots',
    sku: 'AUR-FWR-0072',
    quantity: 5,
    stockLevel: 'critical',
  },
  {
    id: '3',
    name: 'Canvas Weekender Bag',
    sku: 'AUR-ACC-0218',
    quantity: 8,
    stockLevel: 'low',
  },
  {
    id: '4',
    name: 'Merino Beanie',
    sku: 'AUR-ACC-0305',
    quantity: 12,
    stockLevel: 'low',
  },
  {
    id: '5',
    name: 'Ceramic Pour-Over Set',
    sku: 'AUR-HOM-0117',
    quantity: 15,
    stockLevel: 'moderate',
  },
];
