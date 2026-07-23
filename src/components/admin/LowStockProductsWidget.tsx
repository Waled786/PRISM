import { Package } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Badge } from '../ui/Badge';
import type { LowStockProduct, StockLevel } from '../../types/admin';

interface LowStockProductsWidgetProps {
  products: LowStockProduct[];
  className?: string;
}

const stockVariant: Record<StockLevel, 'error' | 'warning' | 'default'> = {
  critical: 'error',
  low: 'warning',
  moderate: 'default',
};

const stockLabel: Record<StockLevel, string> = {
  critical: 'Critical',
  low: 'Low',
  moderate: 'Moderate',
};

export function LowStockProductsWidget({ products, className }: LowStockProductsWidgetProps) {
  return (
    <ul className={cn('divide-y divide-divider', className)}>
      {products.map((product) => (
        <li key={product.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-btn bg-surface text-text-muted">
            <Package className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-text-primary">{product.name}</p>
            <p className="mt-0.5 font-mono text-xs text-text-muted">{product.sku}</p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1">
            <span className="text-sm font-semibold text-text-primary">{product.quantity}</span>
            <Badge variant={stockVariant[product.stockLevel]}>{stockLabel[product.stockLevel]}</Badge>
          </div>
        </li>
      ))}
    </ul>
  );
}
