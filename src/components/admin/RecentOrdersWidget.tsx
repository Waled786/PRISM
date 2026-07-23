import { cn, formatPrice } from '../../lib/utils';
import { Badge } from '../ui/Badge';
import type {
  RecentOrder,
  PaymentStatus,
  OrderFulfillmentStatus,
} from '../../types/admin';

interface RecentOrdersWidgetProps {
  orders: RecentOrder[];
  className?: string;
}

const paymentVariant: Record<PaymentStatus, 'success' | 'warning' | 'info' | 'error'> = {
  paid: 'success',
  pending: 'warning',
  refunded: 'info',
  failed: 'error',
};

const fulfillmentVariant: Record<
  OrderFulfillmentStatus,
  'info' | 'accent' | 'success' | 'error'
> = {
  processing: 'info',
  shipped: 'accent',
  delivered: 'success',
  cancelled: 'error',
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function RecentOrdersWidget({ orders, className }: RecentOrdersWidgetProps) {
  return (
    <div className={cn('overflow-x-auto', className)}>
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-divider text-left text-xs font-semibold uppercase tracking-wide text-text-muted">
            <th className="px-3 py-2.5 font-semibold">Order</th>
            <th className="px-3 py-2.5 font-semibold">Customer</th>
            <th className="hidden px-3 py-2.5 font-semibold sm:table-cell">Date</th>
            <th className="px-3 py-2.5 font-semibold">Payment</th>
            <th className="hidden px-3 py-2.5 font-semibold md:table-cell">Status</th>
            <th className="px-3 py-2.5 text-right font-semibold">Total</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr
              key={order.id}
              className="border-b border-divider last:border-0 transition-colors hover:bg-hover/50"
            >
              <td className="px-3 py-3">
                <span className="font-mono text-xs font-semibold text-text-primary">
                  {order.orderNumber}
                </span>
              </td>
              <td className="px-3 py-3">
                <span className="font-medium text-text-primary">{order.customerName}</span>
              </td>
              <td className="hidden px-3 py-3 text-text-secondary sm:table-cell">
                {formatDate(order.date)}
              </td>
              <td className="px-3 py-3">
                <Badge variant={paymentVariant[order.paymentStatus]}>
                  {order.paymentStatus}
                </Badge>
              </td>
              <td className="hidden px-3 py-3 md:table-cell">
                <Badge variant={fulfillmentVariant[order.status]}>{order.status}</Badge>
              </td>
              <td className="px-3 py-3 text-right font-semibold text-text-primary">
                {formatPrice(order.total)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
