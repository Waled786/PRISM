import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { Product } from '../types';
import { getProducts } from '../services/catalog';
import { ProductGrid } from '../components/products/ProductGrid';
import { FilterBar } from '../components/products/FilterBar';
import { Breadcrumb } from '../components/layout/Breadcrumb';
import { PackageOpen } from 'lucide-react';
import { categories } from '../data/mock';
import { cn } from '../lib/utils';

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const sort = searchParams.get('sort') || 'newest';
  const category = searchParams.get('category') || 'all';
  const search = searchParams.get('search') || '';
  const filter = searchParams.get('filter') || '';

  useEffect(() => {
    setLoading(true);
    getProducts({ category, search, sort, filter }).then((res) => {
      setProducts(res);
      setLoading(false);
    });
  }, [category, search, sort, filter]);

  const setSort = (v: string) => {
    const next = new URLSearchParams(searchParams);
    next.set('sort', v);
    setSearchParams(next);
  };

  const setCategory = (slug: string) => {
    const next = new URLSearchParams(searchParams);
    if (slug === 'all') next.delete('category');
    else next.set('category', slug);
    setSearchParams(next);
  };

  const activeTitle = category === 'all' ? 'All Products' : categories.find((c) => c.slug === category)?.name ?? 'Products';

  return (
    <div className="container-page py-8 lg:py-12">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Products' }, { label: activeTitle }]} />

      <div className="mb-6 mt-4">
        <h1 className="font-display text-h1 font-bold text-text-primary">{activeTitle}</h1>
        {search && (
          <p className="mt-1 text-text-secondary">
            Showing results for <span className="font-medium">"{search}"</span>
          </p>
        )}
      </div>

      <div className="flex gap-8">
        {/* Sidebar */}
        <aside className="hidden w-56 shrink-0 lg:block">
          <div className="sticky top-24 space-y-6">
            <div>
              <h3 className="mb-3 text-sm font-semibold text-text-primary">Categories</h3>
              <ul className="space-y-1">
                <li>
                  <button
                    onClick={() => setCategory('all')}
                    className={cn(
                      'w-full rounded-btn px-3 py-2 text-left text-sm transition-colors',
                      category === 'all' ? 'bg-primary text-primary-fg font-medium' : 'text-text-secondary hover:bg-hover',
                    )}
                  >
                    All Products
                  </button>
                </li>
                {categories.map((c) => (
                  <li key={c.id}>
                    <button
                      onClick={() => setCategory(c.slug)}
                      className={cn(
                        'w-full rounded-btn px-3 py-2 text-left text-sm transition-colors',
                        category === c.slug ? 'bg-primary text-primary-fg font-medium' : 'text-text-secondary hover:bg-hover',
                      )}
                    >
                      {c.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>

        {/* Main */}
        <div className="flex-1">
          <FilterBar sort={sort} onSortChange={setSort} resultCount={products.length}>
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCategory(c.slug)}
                  className={cn(
                    'rounded-pill border px-3 py-1.5 text-xs font-medium transition-colors',
                    category === c.slug
                      ? 'border-primary bg-primary text-primary-fg'
                      : 'border-border text-text-secondary hover:border-text-muted',
                  )}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </FilterBar>

          {products.length === 0 && !loading ? (
            <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
              <PackageOpen className="h-12 w-12 text-text-muted" />
              <div>
                <h3 className="text-lg font-medium text-text-primary">No products found</h3>
                <p className="mt-1 text-sm text-text-muted">Try adjusting your filters or search.</p>
              </div>
            </div>
          ) : (
            <ProductGrid products={products} loading={loading} columns={4} />
          )}
        </div>
      </div>
    </div>
  );
}
