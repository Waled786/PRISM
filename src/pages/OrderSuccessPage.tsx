import { motion } from 'framer-motion';
import { CheckCircle2, Package, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

export function OrderSuccessPage() {
  const orderNumber = `AUR-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  return (
    <div className="container-page flex flex-col items-center justify-center py-16 lg:py-24">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex h-20 w-20 items-center justify-center rounded-full bg-success-soft"
      >
        <CheckCircle2 className="h-12 w-12 text-success" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="mt-6 text-center"
      >
        <h1 className="font-display text-h1 font-bold text-text-primary">Order confirmed</h1>
        <p className="mt-2 text-text-secondary">
          Thank you for your purchase. We've sent a confirmation email with your order details.
        </p>
      </motion.div>

      <Card className="mt-8 w-full max-w-md p-6">
        <div className="flex items-center justify-between border-b border-divider pb-4">
          <div className="flex items-center gap-2">
            <Package className="h-5 w-5 text-secondary" />
            <span className="text-sm font-medium text-text-primary">Order number</span>
          </div>
          <span className="font-mono text-sm font-semibold text-text-primary">{orderNumber}</span>
        </div>
        <div className="pt-4">
          <p className="text-sm text-text-secondary">
            Estimated delivery: <span className="font-medium text-text-primary">3–5 business days</span>
          </p>
          <p className="mt-2 text-sm text-text-muted">
            You can track your order status from your account page.
          </p>
        </div>
      </Card>

      <div className="mt-8 flex gap-3">
        <Button to="/products" size="lg">
          Continue shopping <ArrowRight className="h-4 w-4" />
        </Button>
        <Button variant="outline" to="/account" size="lg">
          View orders
        </Button>
      </div>
    </div>
  );
}
