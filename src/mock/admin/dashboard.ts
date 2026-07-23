import type { DashboardSummary } from '../../types/admin';

export const dashboardSummary: DashboardSummary = {
  totalProducts: 1284,
  totalCategories: 8,
  totalOrders: 3427,
  totalCustomers: 1893,
  monthlyRevenue: 84210.5,
  pendingOrders: 47,
  lowStockProducts: 23,
  activeCoupons: 12,
  revenueTrend: { direction: 'up', value: '12.5%' },
  ordersTrend: { direction: 'up', value: '8.2%' },
  customersTrend: { direction: 'up', value: '15.3%' },
  productsTrend: { direction: 'up', value: '3.1%' },
  pendingTrend: { direction: 'down', value: '4.0%' },
  lowStockTrend: { direction: 'up', value: '9.5%' },
  couponsTrend: { direction: 'down', value: '2.0%' },
  categoriesTrend: { direction: 'up', value: '0.0%' },
};
