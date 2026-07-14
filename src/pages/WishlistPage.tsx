import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { useWishlist } from '../context/wishlist-context';
import { products as allProducts } from '../data/mock';
import { ProductGrid } from '../components/products/ProductGrid';
import { Button } from '../components/ui/Button';
import { Breadcrumb } from '../components/layout/Breadcrumb';

export function WishlistPage() {
  const { ids } = useWishlist();
  const wished = allProducts.filter((p) => ids.includes(p.id));

  return (
    <div className="container-page py-8 lg:py-12">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Wishlist' }]} />
      <div className="mb-6 mt-4 flex items-center justify-between">
        <h1 className="font-display text-h1 font-bold text-text-primary">
          Wishlist {wished.length > 0 && <span className="text-text-muted text-2xl">({wished.length})</span>}
        </h1>
      </div>

      {wished.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-5 py-24 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-surface">
            <Heart className="h-10 w-10 text-text-muted" />
          </div>
          <div>
            <h2 className="font-display text-h3 font-bold">No saved items yet</h2>
            <p className="mt-2 text-text-secondary">Tap the heart icon on any product to save it here.</p>
          </div>
          <Button size="lg" to="/products">
            Browse products <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <ProductGrid products={wished} columns={4} />
      )}
    </div>
  );
}
