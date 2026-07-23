import { cn } from '../../lib/utils';
import { StatsCard } from './StatsCard';
import type { StatItem } from '../../types/admin';

interface StatsGridProps {
  stats: StatItem[];
  loading?: boolean;
  className?: string;
}

export function StatsGrid({ stats, loading, className }: StatsGridProps) {
  return (
    <div
      className={cn(
        'grid gap-4 sm:grid-cols-2 xl:grid-cols-4',
        className,
      )}
    >
      {stats.map((stat) => (
        <StatsCard
          key={stat.id}
          label={stat.label}
          value={stat.value}
          icon={stat.icon}
          trend={stat.trend}
          tone={stat.tone}
          loading={loading || stat.loading}
        />
      ))}
    </div>
  );
}
