import { type HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

export type MetricStatSize = 'lg' | 'md';

export interface MetricStatProps extends HTMLAttributes<HTMLDivElement> {
  value: string;
  label: string;
  size?: MetricStatSize;
}

export interface MetricGroupProps extends HTMLAttributes<HTMLDivElement> {
  items: { value: string; label: string }[];
  size?: MetricStatSize;
}

export function MetricStat({
  value,
  label,
  size = 'lg',
  className,
  ...rest
}: MetricStatProps) {
  return (
    <div className={cn('flex flex-col gap-1', className)} {...rest}>
      <span
        className={cn(
          'font-display font-bold text-primary',
          size === 'lg' ? 'text-display-lg' : 'text-headline-md',
        )}
        style={{ fontVariantNumeric: 'tabular-nums' }}
      >
        {value}
      </span>
      <span className="font-body text-label-sm uppercase text-on-surface-variant">
        {label}
      </span>
    </div>
  );
}

export function MetricGroup({
  items,
  size = 'lg',
  className,
  ...rest
}: MetricGroupProps) {
  return (
    <div
      className={cn('flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-0', className)}
      {...rest}
    >
      {items.map((item, index) => (
        <div key={index} className="flex flex-row sm:flex-row items-center sm:gap-0">
          {index > 0 && (
            <div
              className="hidden sm:block w-px h-12 bg-outline-variant mx-6 shrink-0"
              aria-hidden="true"
            />
          )}
          <MetricStat value={item.value} label={item.label} size={size} />
        </div>
      ))}
    </div>
  );
}
