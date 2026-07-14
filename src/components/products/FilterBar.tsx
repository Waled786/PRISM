import { SlidersHorizontal, X } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../../lib/utils';
import { Button } from '../ui/Button';
import { Drawer } from '../ui/Drawer';

interface FilterBarProps {
  sort: string;
  onSortChange: (v: string) => void;
  resultCount: number;
  children?: React.ReactNode;
}

const sortOptions = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
];

export function FilterBar({ sort, onSortChange, resultCount, children }: FilterBarProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mb-6 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <Button variant="outline" size="sm" className="lg:hidden" onClick={() => setOpen(true)}>
          <SlidersHorizontal className="h-4 w-4" />
          Filters
        </Button>
        <p className="text-sm text-text-muted">
          <span className="font-medium text-text-primary">{resultCount}</span> results
        </p>
      </div>
      <div className="flex items-center gap-2">
        <label htmlFor="sort" className="hidden text-sm text-text-muted sm:inline">
          Sort by
        </label>
        <div className="relative">
          <select
            id="sort"
            value={sort}
            onChange={(e) => onSortChange(e.target.value)}
            className={cn(
              'h-9 appearance-none rounded-btn border border-border bg-surface pl-3 pr-8 text-sm font-medium text-text-primary',
              'transition-colors hover:border-text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15',
            )}
          >
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-text-muted">
            <X className="hidden" />
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </div>

      {/* Desktop filters inline */}
      <div className="hidden lg:block">{children}</div>

      {/* Mobile filters in drawer */}
      <Drawer open={open} onClose={() => setOpen(false)} title="Filters" side="left">
        <div className="p-5">{children}</div>
      </Drawer>
    </div>
  );
}
