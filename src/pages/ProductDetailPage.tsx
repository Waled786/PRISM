import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Heart,
  ShoppingBag,
  Truck,
  RotateCcw,
  ShieldCheck,
  Share2,
  Minus,
  Plus,
  Check,
  ChevronRight,
} from 'lucide-react';
import type { Product } from '../types';
import { getProductBySlug, getRelatedProducts } from '../services/catalog';
import { useCart } from '../context/cart-context';
import { useWishlist } from '../context/wishlist-context';
import { useToast } from '../context/toast-context';
import { formatPrice, discountPercent, cn } from '../lib/utils';
import { Breadcrumb } from '../components/layout/Breadcrumb';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Rating } from '../components/ui/Rating';
import { Skeleton } from '../components/ui/Skeleton';
import { ProductGrid } from '../components/products/ProductGrid';
import { SectionHeading } from '../components/ui/SectionHeading';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [variants, setVariants] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);
  const [tab, setTab] = useState<'description' | 'specifications' | 'reviews'>('description');

  const { add } = useCart();
  const { has, toggle } = useWishlist();
  const { toast } = useToast();

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    setActiveImage(0);
    setQuantity(1);
    getProductBySlug(slug).then((p) => {
      setProduct(p ?? null);
      setLoading(false);
      if (p) {
        const defaultVariants: Record<string, string> = {};
        p.variants.forEach((v) => {
          defaultVariants[v.id] = v.options[0];
        });
        setVariants(defaultVariants);
        getRelatedProducts(p.id, 4).then(setRelated);
      }
    });
  }, [slug]);

  if (loading) {
    return (
      <div className="container-page py-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <Skeleton className="aspect-square w-full rounded-card" />
          <div className="space-y-4">
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-8 w-2/3" />
            <Skeleton className="h-6 w-1/4" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container-page flex flex-col items-center justify-center gap-4 py-32 text-center">
        <h1 className="font-display text-h2 font-bold">Product not found</h1>
        <p className="text-text-secondary">The product you're looking for doesn't exist or has been removed.</p>
        <Button to="/products">Back to products</Button>
      </div>
    );
  }

  const wished = has(product.id);
  const discount = discountPercent(product.price, product.compareAtPrice);
  const inStock = product.stock > 0;
  const allVariantsSelected = product.variants.every((v) => variants[v.id]);

  const handleAdd = () => {
    if (!allVariantsSelected) {
      toast('Please select all options', 'warning');
      return;
    }
    add(product, variants, quantity);
    toast(`${product.name} added to cart`);
  };

  const handleBuyNow = () => {
    if (!allVariantsSelected) {
      toast('Please select all options', 'warning');
      return;
    }
    add(product, variants, quantity);
    window.location.href = '/checkout';
  };

  return (
    <div className="container-page py-8 lg:py-12">
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: 'Products', to: '/products' },
          { label: product.category, to: `/products?category=${product.category.toLowerCase()}` },
          { label: product.name },
        ]}
      />

      <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Gallery */}
        <div className="flex flex-col gap-4">
          <motion.div
            key={activeImage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="relative aspect-square overflow-hidden rounded-card border border-border bg-surface"
          >
            <img
              src={product.images[activeImage]?.url}
              alt={product.images[activeImage]?.alt ?? product.name}
              className="h-full w-full object-cover"
            />
            <div className="absolute left-4 top-4 flex flex-col gap-1.5">
              {product.isNew && <Badge variant="primary">New</Badge>}
              {discount > 0 && <Badge variant="error">-{discount}%</Badge>}
            </div>
          </motion.div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((img, i) => (
                <button
                  key={img.id}
                  onClick={() => setActiveImage(i)}
                  className={cn(
                    'relative aspect-square overflow-hidden rounded-btn border-2 transition-colors',
                    i === activeImage ? 'border-primary' : 'border-border hover:border-text-muted',
                  )}
                >
                  <img src={img.url} alt={img.alt} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col gap-5">
          <div>
            <Link
              to={`/products?category=${product.category.toLowerCase()}`}
              className="text-sm font-medium text-text-muted hover:text-text-primary"
            >
              {product.brand}
            </Link>
            <h1 className="mt-1 font-display text-h2 font-bold text-text-primary">{product.name}</h1>
            <div className="mt-2 flex items-center gap-3">
              <Rating value={product.rating} count={product.reviewCount} />
              <button
                onClick={() => setTab('reviews')}
                className="text-sm text-text-muted underline-offset-2 hover:text-text-primary hover:underline"
              >
                {product.reviewCount} reviews
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold text-text-primary">{formatPrice(product.price)}</span>
            {product.compareAtPrice && (
              <span className="text-lg text-text-muted line-through">{formatPrice(product.compareAtPrice)}</span>
            )}
            {discount > 0 && <Badge variant="error">Save {discount}%</Badge>}
          </div>

          <p className="text-text-secondary leading-relaxed">{product.description}</p>

          {/* Variants */}
          {product.variants.map((v) => (
            <div key={v.id}>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-medium text-text-primary">{v.name}</span>
                <span className="text-sm text-text-muted">{variants[v.id]}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {v.options.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setVariants((prev) => ({ ...prev, [v.id]: opt }))}
                    className={cn(
                      'min-w-[2.75rem] rounded-btn border px-3.5 py-2 text-sm font-medium transition-all duration-200',
                      variants[v.id] === opt
                        ? 'border-primary bg-primary text-primary-fg'
                        : 'border-border bg-card text-text-primary hover:border-text-muted',
                    )}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}

          {/* Stock */}
          <div className="flex items-center gap-2 text-sm">
            {inStock ? (
              <>
                <Check className="h-4 w-4 text-success" />
                <span className="text-success font-medium">In stock</span>
                <span className="text-text-muted">— {product.stock} available</span>
              </>
            ) : (
              <span className="text-error font-medium">Out of stock</span>
            )}
          </div>

          {/* Quantity + Add */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex items-center justify-between rounded-btn border border-border bg-card px-2 sm:justify-start">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="rounded-btn p-2 text-text-muted transition-colors hover:text-text-primary"
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-12 text-center text-sm font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                className="rounded-btn p-2 text-text-muted transition-colors hover:text-text-primary"
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <Button size="lg" className="flex-1" onClick={handleAdd} disabled={!inStock}>
              <ShoppingBag className="h-4 w-4" />
              Add to Cart
            </Button>
            <Button size="lg" variant="secondary" onClick={handleBuyNow} disabled={!inStock}>
              Buy Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="px-3.5"
              onClick={() => {
                toggle(product.id);
                toast(wished ? 'Removed from wishlist' : 'Saved to wishlist', wished ? 'info' : 'success');
              }}
              aria-label="Toggle wishlist"
            >
              <Heart className={cn('h-5 w-5', wished && 'fill-secondary text-secondary')} />
            </Button>
          </div>

          {/* Share */}
          <button
            onClick={() => {
              navigator.clipboard?.writeText(window.location.href);
              toast('Link copied to clipboard');
            }}
            className="flex w-fit items-center gap-1.5 text-sm text-text-muted transition-colors hover:text-text-primary"
          >
            <Share2 className="h-4 w-4" />
            Share
          </button>

          {/* Trust */}
          <div className="grid grid-cols-3 gap-3 border-t border-divider pt-5">
            {[
              { icon: Truck, label: 'Free shipping over $75' },
              { icon: RotateCcw, label: '30-day free returns' },
              { icon: ShieldCheck, label: '2-year warranty' },
            ].map((f) => (
              <div key={f.label} className="flex flex-col items-center gap-1.5 text-center">
                <f.icon className="h-5 w-5 text-secondary" />
                <span className="text-xs text-text-muted">{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-16">
        <div className="flex gap-1 border-b border-border">
          {(['description', 'specifications', 'reviews'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                'relative px-4 py-3 text-sm font-medium capitalize transition-colors',
                tab === t ? 'text-text-primary' : 'text-text-muted hover:text-text-primary',
              )}
            >
              {t === 'reviews' ? `Reviews (${product.reviewCount})` : t}
              {tab === t && (
                <motion.div
                  layoutId="tab-underline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                />
              )}
            </button>
          ))}
        </div>
        <div className="py-8">
          {tab === 'description' && (
            <div className="max-w-2xl space-y-4 text-text-secondary leading-relaxed">
              <p>{product.description}</p>
              <p>
                Each piece is crafted with intention, using responsibly sourced materials and
                time-honored techniques. Designed in our studio and made to be lived in —
                these are essentials that endure.
              </p>
            </div>
          )}
          {tab === 'specifications' && (
            <div className="max-w-2xl">
              <dl className="divide-y divide-divider">
                {product.specifications.map((s) => (
                  <div key={s.label} className="flex justify-between py-3">
                    <dt className="text-sm font-medium text-text-primary">{s.label}</dt>
                    <dd className="text-sm text-text-secondary">{s.value}</dd>
                  </div>
                ))}
                <div className="flex justify-between py-3">
                  <dt className="text-sm font-medium text-text-primary">SKU</dt>
                  <dd className="text-sm text-text-muted">{product.sku}</dd>
                </div>
              </dl>
            </div>
          )}
          {tab === 'reviews' && (
            <div className="max-w-3xl space-y-6">
              {product.reviews.map((r) => (
                <div key={r.id} className="border-b border-divider pb-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-pill bg-surface text-sm font-medium text-text-secondary">
                        {r.author.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-text-primary">{r.author}</p>
                        {r.verified && (
                          <span className="flex items-center gap-1 text-xs text-success">
                            <Check className="h-3 w-3" /> Verified buyer
                          </span>
                        )}
                      </div>
                    </div>
                    <Rating value={r.rating} showCount={false} />
                  </div>
                  <h4 className="mt-3 text-sm font-medium text-text-primary">{r.title}</h4>
                  <p className="mt-1 text-sm text-text-secondary">{r.body}</p>
                  <p className="mt-2 text-xs text-text-muted">{new Date(r.date).toLocaleDateString()}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="mt-12">
          <SectionHeading eyebrow="You may also like" title="Related products" className="mb-8" />
          <ProductGrid products={related} columns={4} />
        </div>
      )}
    </div>
  );
}
