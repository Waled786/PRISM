import {
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  FolderTree,
  Clock,
  Hourglass,
  AlertTriangle,
  Ticket,
  TrendingUp,
} from 'lucide-react';
import { DashboardHeader } from '../../components/admin/DashboardHeader';
import { StatsGrid } from '../../components/admin/StatsGrid';
import { DashboardSection } from '../../components/admin/DashboardSection';
import { RecentOrdersWidget } from '../../components/admin/RecentOrdersWidget';
import { LowStockProductsWidget } from '../../components/admin/LowStockProductsWidget';
import { Button } from '../../components/ui/Button';
import { Skeleton } from '../../components/ui/Skeleton';
import { Badge } from '../../components/ui/Badge';
import { formatPrice, formatCompact } from '../../lib/utils';
import { dashboardSummary } from '../../mock/admin/dashboard';
import { recentOrders } from '../../mock/admin/recentOrders';
import { lowStockProducts } from '../../mock/admin/lowStockProducts';
import type { StatItem } from '../../types/admin';

function buildStats(summary: typeof dashboardSummary): StatItem[] {
  return [
    {
      id: 'monthly-revenue',
      label: 'Monthly Revenue',
      value: formatPrice(summary.monthlyRevenue),
      icon: <DollarSign className="h-5 w-5" />,
      tone: 'success',
      trend: summary.revenueTrend,
    },
    {
      id: 'total-orders',
      label: 'Total Orders',
      value: formatCompact(summary.totalOrders),
      icon: <ShoppingCart className="h-5 w-5" />,
      tone: 'info',
      trend: summary.ordersTrend,
    },
    {
      id: 'total-customers',
      label: 'Total Customers',
      value: formatCompact(summary.totalCustomers),
      icon: <Users className="h-5 w-5" />,
      tone: 'accent',
      trend: summary.customersTrend,
    },
    {
      id: 'total-products',
      label: 'Total Products',
      value: formatCompact(summary.totalProducts),
      icon: <Package className="h-5 w-5" />,
      tone: 'primary',
      trend: summary.productsTrend,
    },
    {
      id: 'total-categories',
      label: 'Total Categories',
      value: formatCompact(summary.totalCategories),
      icon: <FolderTree className="h-5 w-5" />,
      tone: 'secondary',
      trend: summary.categoriesTrend,
    },
    {
      id: 'pending-orders',
      label: 'Pending Orders',
      value: formatCompact(summary.pendingOrders),
      icon: <Hourglass className="h-5 w-5" />,
      tone: 'warning',
      trend: summary.pendingTrend,
    },
    {
      id: 'low-stock-products',
      label: 'Low Stock Products',
      value: formatCompact(summary.lowStockProducts),
      icon: <AlertTriangle className="h-5 w-5" />,
      tone: 'error',
      trend: summary.lowStockTrend,
    },
    {
      id: 'active-coupons',
      label: 'Active Coupons',
      value: formatCompact(summary.activeCoupons),
      icon: <Ticket className="h-5 w-5" />,
      tone: 'info',
      trend: summary.couponsTrend,
    },
  ];
}

export function AdminDashboardPage() {
  const stats = buildStats(dashboardSummary);

  return (
    <div className="flex flex-col gap-6">
      <DashboardHeader
        title="Dashboard"
        description="Overview of your store performance and recent activity."
        actions={
          <>
            <Button variant="outline" size="sm">
              <Clock className="h-4 w-4" />
              Last 30 days
            </Button>
            <Button size="sm">
              <TrendingUp className="h-4 w-4" />
              Reports
            </Button>
          </>
        }
      />

      <StatsGrid stats={stats} />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <DashboardSection
            title="Sales Overview"
            description="Revenue trend across the selected period"
            actions={<Badge variant="info">Placeholder</Badge>}
          >
            <div className="flex h-72 items-center justify-center">
              <div className="flex flex-col items-center gap-3 text-center">
                <Skeleton className="h-48 w-full max-w-md" />
                <p className="text-sm text-text-muted">Chart will appear here</p>
              </div>
            </div>
          </DashboardSection>
        </div>

        <div>
          <DashboardSection
            title="Low Stock Products"
            description="Items that need restocking soon"
            actions={
              <Button variant="ghost" size="sm" to="/admin/inventory">
                View all
              </Button>
            }
          >
            <LowStockProductsWidget products={lowStockProducts} />
          </DashboardSection>
        </div>
      </div>

      <DashboardSection
        title="Recent Orders"
        description="Latest orders placed in your store"
        actions={
          <Button variant="ghost" size="sm" to="/admin/orders">
            View all
          </Button>
        }
      >
        <RecentOrdersWidget orders={recentOrders} />
      </DashboardSection>
    </div>
  );
}
