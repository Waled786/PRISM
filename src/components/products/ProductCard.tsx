import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag } from 'lucide-react';
import type { Product } from '../../types';
import { formatPrice, discountPercent, cn } from '../../lib/utils';
import { Badge } from '../ui/Badge';
import { Rating } from '../ui/Rating';
import { useWishlist } from '../../context/wishlist-context';
import { useCart } from '../../context/cart-context';
import { useToast } from '../../context/toast-context';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { has, toggle } = useWishlist();
  const { add } = useCart();
  const { toast } = useToast();
  const wished = has(product.id);
  const discount = discountPercent(product.price, product.compareAtPrice);

  const quickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const variant: Record<string, string> = {};
    product.variants.forEach((v) => {
      variant[v.id] = v.options[0];
    });
    add(product, variant, 1);
    toast(`${product.name} added to cart`);
  };

  const toggleWish = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggle(product.id);
    toast(wished ? 'Removed from wishlist' : 'Saved to wishlist', wished ? 'info' : 'success');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3), ease: [0.22, 1, 0.36, 1] }}
    >
      <Link to={`/products/${product.slug}`} className="group block">
        <div className="relative overflow-hidden rounded-card border border-border bg-card">
          {/* Image */}
          <div className="relative aspect-[4/5] overflow-hidden bg-surface">
            <img
              src={product.images[0]?.url}
              alt={product.images[0]?.alt ?? product.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 ease-spring group-hover:scale-105"
            />
            {/* Badges */}
            <div className="absolute left-3 top-3 flex flex-col gap-1.5">
              {product.isNew && <Badge variant="primary">New</Badge>}
              {discount > 0 && <Badge variant="error">-{discount}%</Badge>}
              {product.isBestSeller && !product.isNew && <Badge variant="accent">Bestseller</Badge>}
            </div>
            {/* Wishlist */}
            <button
              onClick={toggleWish}
              className={cn(
                'absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-pill backdrop-blur-md transition-all duration-200',
                wished
                  ? 'bg-secondary text-secondary-fg'
                  : 'bg-bg/70 text-text-primary hover:bg-bg',
              )}
              aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <Heart className={cn('h-4 w-4', wished && 'fill-current')} />
            </button>
            {/* Quick add */}
            <div className="absolute inset-x-3 bottom-3 translate-y-2 opacity-0 transition-all duration-300 ease-spring group-hover:translate-y-0 group-hover:opacity-100">
              <button
                onClick={quickAdd}
                className="flex w-full items-center justify-center gap-2 rounded-btn bg-primary/95 px-4 py-2.5 text-sm font-medium text-primary-fg backdrop-blur-md transition-colors hover:bg-primary"
              >
                <ShoppingBag className="h-4 w-4" />
                Quick Add
              </button>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="mt-3 px-0.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-text-muted">{product.brand}</p>
            <Rating value={product.rating} count={product.reviewCount} showCount={false} />
          </div>
          <h3 className="mt-1 line-clamp-1 text-sm font-medium text-text-primary transition-colors group-hover:text-primary">
            {product.name}
          </h3>
          <div className="mt-1.5 flex items-center gap-2">
            <span className="text-sm font-semibold text-text-primary">{formatPrice(product.price)}</span>
            {product.compareAtPrice && (
              <span className="text-sm text-text-muted line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
