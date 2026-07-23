import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import type { StatTone } from '../../types/admin';
import { cn, formatCompact } from '../../lib/utils';
import { Card } from '../ui/Card';
import { Skeleton } from '../ui/Skeleton';

interface StatsCardProps {
  label: string;
  value: string;
  icon: ReactNode;
  trend?: { direction: 'up' | 'down'; value: string };
  tone?: StatTone;
  loading?: boolean;
  className?: string;
}

const toneStyles: Record<StatTone, string> = {
  primary: 'bg-primary-soft text-primary',
  secondary: 'bg-secondary-soft text-secondary',
  accent: 'bg-accent-soft text-accent',
  success: 'bg-success-soft text-success',
  warning: 'bg-warning-soft text-warning',
  error: 'bg-error-soft text-error',
  info: 'bg-info-soft text-info',
};

export function StatsCard({
  label,
  value,
  icon,
  trend,
  tone = 'primary',
  loading,
  className,
}: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card className={cn('p-5', className)}>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-text-secondary">{label}</p>
            {loading ? (
              <Skeleton className="mt-2 h-7 w-24" />
            ) : (
              <p className="mt-2 font-display text-2xl font-bold text-text-primary">
                {value}
              </p>
            )}
          </div>
          <div
            className={cn(
              'flex h-11 w-11 shrink-0 items-center justify-center rounded-card',
              toneStyles[tone],
            )}
          >
            {icon}
          </div>
        </div>
        {trend && !loading && (
          <div className="mt-3 flex items-center gap-1.5">
            <span
              className={cn(
                'inline-flex items-center gap-0.5 text-xs font-semibold',
                trend.direction === 'up' ? 'text-success' : 'text-error',
              )}
            >
              {trend.direction === 'up' ? (
                <ArrowUpRight className="h-3.5 w-3.5" />
              ) : (
                <ArrowDownRight className="h-3.5 w-3.5" />
              )}
              {trend.value}
            </span>
            <span className="text-xs text-text-muted">vs last period</span>
          </div>
        )}
      </Card>
    </motion.div>
  );
}
