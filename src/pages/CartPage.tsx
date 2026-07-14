import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Tag, Truck } from 'lucide-react';
import { useCart } from '../context/cart-context';
import { useToast } from '../context/toast-context';
import { formatPrice } from '../lib/utils';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Breadcrumb } from '../components/layout/Breadcrumb';
import { config } from '../config/site';
import { useState } from 'react';

export function CartPage() {
  const { items, subtotal, shipping, tax, total, setQty, remove } = useCart();
  const { toast } = useToast();
  const [coupon, setCoupon] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState('');

  const remaining = config.freeShippingThreshold - subtotal;
  const progress = Math.min(100, (subtotal / config.freeShippingThreshold) * 100);

  const applyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (coupon.trim().toUpperCase() === 'WELCOME10') {
      setAppliedCoupon(coupon.trim().toUpperCase());
      toast('Coupon WELCOME10 applied — 10% off!', 'success');
    } else {
      toast('Invalid coupon code', 'error');
    }
  };

  const discount = appliedCoupon === 'WELCOME10' ? subtotal * 0.1 : 0;
  const finalTotal = total - discount;

  if (items.length === 0) {
    return (
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Cart' }]} />
        <div className="flex flex-col items-center justify-center gap-5 py-24 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-surface">
            <ShoppingBag className="h-10 w-10 text-text-muted" />
          </div>
          <div>
            <h1 className="font-display text-h2 font-bold text-text-primary">Your cart is empty</h1>
            <p className="mt-2 text-text-secondary">Looks like you haven't added anything yet.</p>
          </div>
          <Button size="lg" to="/products">
            Start shopping <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container-page py-8 lg:py-12">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Cart' }]} />
      <h1 className="mb-6 mt-4 font-display text-h1 font-bold text-text-primary">Shopping Cart</h1>

      {/* Free shipping progress */}
      {remaining > 0 && (
        <Card className="mb-6 flex items-center gap-4 p-4">
          <Truck className="h-5 w-5 shrink-0 text-secondary" />
          <div className="flex-1">
            <p className="text-sm text-text-secondary">
              Add <span className="font-medium text-text-primary">{formatPrice(remaining)}</span> more for free shipping
            </p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-pill bg-surface">
              <div
                className="h-full rounded-pill bg-secondary transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </Card>
      )}

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Items */}
        <div className="lg:col-span-2">
          <div className="space-y-4">
            {items.map((item) => {
              const variantKey = Object.entries(item.variant)
                .map(([k, v]) => `${k}: ${v}`)
                .join(' · ');
              return (
                <Card key={`${item.productId}-${variantKey}`} className="flex gap-4 p-4">
                  <Link to={`/products/${item.slug}`} className="shrink-0">
                    <div className="h-28 w-24 overflow-hidden rounded-btn bg-surface">
                      <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                    </div>
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-2">
                      <Link
                        to={`/products/${item.slug}`}
                        className="text-sm font-medium text-text-primary hover:text-primary"
                      >
                        {item.name}
                      </Link>
                      <button
                        onClick={() => {
                          remove(item.productId, item.variant);
                          toast('Item removed from cart', 'info');
                        }}
                        className="text-text-muted transition-colors hover:text-error"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    {variantKey && <p className="mt-0.5 text-xs text-text-muted capitalize">{variantKey}</p>}
                    <div className="mt-auto flex items-end justify-between pt-3">
                      <div className="flex items-center gap-1 rounded-btn border border-border">
                        <button
                          onClick={() => setQty(item.productId, item.variant, item.quantity - 1)}
                          className="rounded-btn p-2 text-text-muted transition-colors hover:text-text-primary"
                          aria-label="Decrease"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                        <button
                          onClick={() => setQty(item.productId, item.variant, item.quantity + 1)}
                          className="rounded-btn p-2 text-text-muted transition-colors hover:text-text-primary"
                          aria-label="Increase"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-text-primary">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <Card className="sticky top-24 p-6">
            <h2 className="font-display text-lg font-semibold text-text-primary">Order Summary</h2>

            {/* Coupon */}
            <form onSubmit={applyCoupon} className="mt-4">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
                  <input
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    placeholder="Coupon code"
                    className="h-10 w-full rounded-btn border border-border bg-surface pl-9 pr-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
                  />
                </div>
                <Button size="sm" variant="outline" type="submit">Apply</Button>
              </div>
              {appliedCoupon && (
                <p className="mt-2 flex items-center gap-1 text-xs text-success">
                  <Tag className="h-3 w-3" /> {appliedCoupon} applied
                </p>
              )}
              <p className="mt-2 text-xs text-text-muted">Try "WELCOME10" for 10% off</p>
            </form>

            <div className="mt-5 space-y-3 border-t border-divider pt-5">
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Subtotal</span>
                <span className="font-medium text-text-primary">{formatPrice(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Discount</span>
                  <span className="font-medium text-success">-{formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Shipping</span>
                <span className="font-medium text-text-primary">
                  {shipping === 0 ? 'Free' : formatPrice(shipping)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Tax (8%)</span>
                <span className="font-medium text-text-primary">{formatPrice(tax)}</span>
              </div>
            </div>
            <div className="mt-4 flex justify-between border-t border-divider pt-4">
              <span className="font-display text-lg font-semibold text-text-primary">Total</span>
              <span className="font-display text-lg font-bold text-text-primary">{formatPrice(finalTotal)}</span>
            </div>

            <Button size="lg" className="mt-5 w-full" to="/checkout">
              Checkout <ArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="ghost" className="mt-2 w-full" to="/products">
              Continue shopping
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
