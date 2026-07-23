import type { ReactNode } from 'react';

export type StatTone = 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'error' | 'info';

export interface StatItem {
  id: string;
  label: string;
  value: string;
  icon: ReactNode;
  trend?: { direction: 'up' | 'down'; value: string };
  tone?: StatTone;
  loading?: boolean;
}

export interface StatsCardProps {
  label: string;
  value: string;
  icon: ReactNode;
  trend?: { direction: 'up' | 'down'; value: string };
  tone?: StatTone;
  loading?: boolean;
  className?: string;
}

export interface StatsGridProps {
  stats: StatItem[];
  loading?: boolean;
  className?: string;
}

export interface DashboardHeaderProps {
  title: string;
  description?: string;
  actions?: ReactNode;
  className?: string;
}

export interface DashboardSectionProps {
  title: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}

export interface AdminNavItem {
  label: string;
  to: string;
  icon: ReactNode;
}

export type MetricTone =
  | 'primary'
  | 'secondary'
  | 'accent'
  | 'success'
  | 'warning'
  | 'error'
  | 'info';

export interface DashboardMetric {
  id: string;
  label: string;
  value: string;
  tone: MetricTone;
  trend?: { direction: 'up' | 'down'; value: string };
}

export interface DashboardSummary {
  totalProducts: number;
  totalCategories: number;
  totalOrders: number;
  totalCustomers: number;
  monthlyRevenue: number;
  pendingOrders: number;
  lowStockProducts: number;
  activeCoupons: number;
  revenueTrend: { direction: 'up' | 'down'; value: string };
  ordersTrend: { direction: 'up' | 'down'; value: string };
  customersTrend: { direction: 'up' | 'down'; value: string };
  productsTrend: { direction: 'up' | 'down'; value: string };
  pendingTrend: { direction: 'up' | 'down'; value: string };
  lowStockTrend: { direction: 'up' | 'down'; value: string };
  couponsTrend: { direction: 'up' | 'down'; value: string };
  categoriesTrend: { direction: 'up' | 'down'; value: string };
}

export type PaymentStatus = 'paid' | 'pending' | 'refunded' | 'failed';

export type OrderFulfillmentStatus =
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

export interface RecentOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  date: string;
  paymentStatus: PaymentStatus;
  status: OrderFulfillmentStatus;
  total: number;
}

export type StockLevel = 'critical' | 'low' | 'moderate';

export interface LowStockProduct {
  id: string;
  name: string;
  sku: string;
  quantity: number;
  stockLevel: StockLevel;
}
