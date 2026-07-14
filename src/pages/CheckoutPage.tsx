import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronRight, CreditCard, Truck, MapPin, Lock } from 'lucide-react';
import { useCart } from '../context/cart-context';
import { formatPrice, cn } from '../lib/utils';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { Breadcrumb } from '../components/layout/Breadcrumb';

const addressSchema = z.object({
  fullName: z.string().min(2, 'Enter your full name'),
  line1: z.string().min(3, 'Enter your address'),
  line2: z.string().optional(),
  city: z.string().min(2, 'Enter city'),
  state: z.string().min(2, 'Enter state'),
  postalCode: z.string().min(3, 'Enter postal code'),
  country: z.string().min(2, 'Enter country'),
  phone: z.string().min(6, 'Enter phone number'),
});

type AddressForm = z.infer<typeof addressSchema>;

const steps = [
  { id: 0, label: 'Shipping', icon: MapPin },
  { id: 1, label: 'Delivery', icon: Truck },
  { id: 2, label: 'Payment', icon: CreditCard },
];

const deliveryOptions = [
  { id: 'standard', label: 'Standard Shipping', desc: '5–7 business days', price: 8 },
  { id: 'express', label: 'Express Shipping', desc: '2–3 business days', price: 18 },
  { id: 'overnight', label: 'Overnight', desc: 'Next business day', price: 32 },
];

export function CheckoutPage() {
  const { items, subtotal, tax, total, clear } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [delivery, setDelivery] = useState('standard');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [placing, setPlacing] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<AddressForm>({
    resolver: zodResolver(addressSchema),
  });

  if (items.length === 0 && !placing) {
    return (
      <div className="container-page flex flex-col items-center justify-center gap-4 py-32 text-center">
        <h1 className="font-display text-h2 font-bold">Your cart is empty</h1>
        <Button to="/products">Browse products</Button>
      </div>
    );
  }

  const deliveryPrice = deliveryOptions.find((d) => d.id === delivery)?.price ?? 0;
  const finalTotal = total + deliveryPrice - 8; // adjust since cart shipping was $8 flat

  const onShippingSubmit = (data: AddressForm) => {
    // In a real app, persist shipping address. For now, advance.
    void data;
    setStep(1);
  };

  const placeOrder = () => {
    setPlacing(true);
    setTimeout(() => {
      clear();
      navigate('/order-success');
    }, 1200);
  };

  return (
    <div className="container-page py-8 lg:py-12">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Cart', to: '/cart' }, { label: 'Checkout' }]} />
      <h1 className="mb-6 mt-4 font-display text-h1 font-bold text-text-primary">Checkout</h1>

      {/* Stepper */}
      <div className="mb-8 flex items-center gap-2">
        {steps.map((s, i) => (
          <div key={s.id} className="flex flex-1 items-center gap-2">
            <div
              className={cn(
                'flex h-9 w-9 items-center justify-center rounded-pill border-2 transition-colors',
                i < step
                  ? 'border-success bg-success text-success-fg'
                  : i === step
                  ? 'border-primary bg-primary text-primary-fg'
                  : 'border-border bg-card text-text-muted',
              )}
            >
              {i < step ? <Check className="h-4 w-4" /> : <s.icon className="h-4 w-4" />}
            </div>
            <span className={cn('text-sm font-medium', i === step ? 'text-text-primary' : 'text-text-muted')}>
              {s.label}
            </span>
            {i < steps.length - 1 && <div className="h-px flex-1 bg-divider" />}
          </div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            {/* Step 0: Shipping */}
            {step === 0 && (
              <motion.div
                key="shipping"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.25 }}
              >
                <Card className="p-6">
                  <h2 className="mb-4 font-display text-lg font-semibold">Shipping Address</h2>
                  <form onSubmit={handleSubmit(onShippingSubmit)} className="space-y-4">
                    <Input label="Full name" {...register('fullName')} error={errors.fullName?.message} />
                    <Input label="Address line 1" {...register('line1')} error={errors.line1?.message} />
                    <Input label="Address line 2 (optional)" {...register('line2')} />
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Input label="City" {...register('city')} error={errors.city?.message} />
                      <Input label="State / Province" {...register('state')} error={errors.state?.message} />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Input label="Postal code" {...register('postalCode')} error={errors.postalCode?.message} />
                      <Input label="Country" {...register('country')} error={errors.country?.message} />
                    </div>
                    <Input label="Phone" type="tel" {...register('phone')} error={errors.phone?.message} />
                    <Button type="submit" size="lg" className="w-full">
                      Continue to delivery <ChevronRight className="h-4 w-4" />
                    </Button>
                  </form>
                </Card>
              </motion.div>
            )}

            {/* Step 1: Delivery */}
            {step === 1 && (
              <motion.div
                key="delivery"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.25 }}
              >
                <Card className="p-6">
                  <h2 className="mb-4 font-display text-lg font-semibold">Delivery Method</h2>
                  <div className="space-y-3">
                    {deliveryOptions.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => setDelivery(opt.id)}
                        className={cn(
                          'flex w-full items-center justify-between rounded-card border-2 p-4 transition-colors',
                          delivery === opt.id ? 'border-primary bg-primary-soft' : 'border-border hover:border-text-muted',
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={cn(
                              'flex h-5 w-5 items-center justify-center rounded-pill border-2',
                              delivery === opt.id ? 'border-primary' : 'border-border',
                            )}
                          >
                            {delivery === opt.id && <div className="h-2.5 w-2.5 rounded-pill bg-primary" />}
                          </div>
                          <div className="text-left">
                            <p className="text-sm font-medium text-text-primary">{opt.label}</p>
                            <p className="text-xs text-text-muted">{opt.desc}</p>
                          </div>
                        </div>
                        <span className="text-sm font-semibold text-text-primary">
                          {opt.price === 0 ? 'Free' : formatPrice(opt.price)}
                        </span>
                      </button>
                    ))}
                  </div>
                  <div className="mt-6 flex gap-3">
                    <Button variant="outline" size="lg" onClick={() => setStep(0)}>Back</Button>
                    <Button size="lg" className="flex-1" onClick={() => setStep(2)}>
                      Continue to payment <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            )}

            {/* Step 2: Payment */}
            {step === 2 && (
              <motion.div
                key="payment"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.25 }}
              >
                <Card className="p-6">
                  <h2 className="mb-4 font-display text-lg font-semibold">Payment Method</h2>
                  <div className="mb-4 flex gap-2">
                    {[
                      { id: 'card', label: 'Credit Card' },
                      { id: 'paypal', label: 'PayPal' },
                      { id: 'applepay', label: 'Apple Pay' },
                    ].map((m) => (
                      <button
                        key={m.id}
                        onClick={() => setPaymentMethod(m.id)}
                        className={cn(
                          'flex-1 rounded-btn border-2 px-4 py-3 text-sm font-medium transition-colors',
                          paymentMethod === m.id ? 'border-primary bg-primary-soft' : 'border-border hover:border-text-muted',
                        )}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>

                  {paymentMethod === 'card' && (
                    <div className="space-y-4">
                      <Input label="Card number" placeholder="1234 5678 9012 3456" icon={<CreditCard className="h-4 w-4" />} />
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Input label="Expiry" placeholder="MM / YY" />
                        <Input label="CVC" placeholder="123" />
                      </div>
                    </div>
                  )}
                  {paymentMethod !== 'card' && (
                    <div className="flex flex-col items-center gap-3 rounded-card border border-dashed border-border py-12 text-center">
                      <p className="text-sm text-text-secondary">
                        You'll be redirected to {paymentMethod === 'paypal' ? 'PayPal' : 'Apple Pay'} to complete your purchase.
                      </p>
                    </div>
                  )}

                  <div className="mt-4 flex items-center gap-2 text-xs text-text-muted">
                    <Lock className="h-3.5 w-3.5" />
                    Your payment information is encrypted and secure.
                  </div>

                  <div className="mt-6 flex gap-3">
                    <Button variant="outline" size="lg" onClick={() => setStep(1)}>Back</Button>
                    <Button size="lg" className="flex-1" onClick={placeOrder} loading={placing}>
                      {placing ? 'Placing order…' : `Place order — ${formatPrice(finalTotal)}`}
                    </Button>
                  </div>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <Card className="sticky top-24 p-6">
            <h2 className="mb-4 font-display text-lg font-semibold">Order Summary</h2>
            <div className="space-y-3">
              {items.map((item) => (
                <div key={`${item.productId}-${JSON.stringify(item.variant)}`} className="flex gap-3">
                  <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-btn bg-surface">
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                    <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-pill bg-primary text-[10px] font-bold text-primary-fg">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-text-primary line-clamp-1">{item.name}</p>
                    <p className="text-xs text-text-muted capitalize">
                      {Object.values(item.variant).join(' · ')}
                    </p>
                    <p className="text-sm font-medium text-text-primary">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 space-y-2 border-t border-divider pt-4 text-sm">
              <div className="flex justify-between">
                <span className="text-text-secondary">Subtotal</span>
                <span className="font-medium">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Delivery</span>
                <span className="font-medium">{formatPrice(deliveryPrice)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Tax</span>
                <span className="font-medium">{formatPrice(tax)}</span>
              </div>
            </div>
            <div className="mt-4 flex justify-between border-t border-divider pt-4">
              <span className="font-display text-lg font-semibold">Total</span>
              <span className="font-display text-lg font-bold">{formatPrice(finalTotal)}</span>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
