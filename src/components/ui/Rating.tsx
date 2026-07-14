import { Star } from 'lucide-react';
import { cn } from '../../lib/utils';

interface RatingProps {
  value: number;
  count?: number;
  size?: 'sm' | 'md';
  showCount?: boolean;
  className?: string;
}

export function Rating({ value, count, size = 'sm', showCount = true, className }: RatingProps) {
  const stars = [1, 2, 3, 4, 5];
  const dim = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';
  return (
    <div className={cn('flex items-center gap-1.5', className)}>
      <div className="flex items-center">
        {stars.map((s) => (
          <Star
            key={s}
            className={cn(
              dim,
              s <= Math.round(value) ? 'fill-secondary text-secondary' : 'text-border',
            )}
          />
        ))}
      </div>
      {showCount && (
        <span className="text-xs text-text-muted">
          {value.toFixed(1)}
          {typeof count === 'number' && ` (${count})`}
        </span>
      )}
    </div>
  );
}
