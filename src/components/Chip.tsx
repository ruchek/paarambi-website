import { type HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

export type ChipVariant = 'soft' | 'solid' | 'outline';
export type ChipTone = 'primary' | 'neutral' | 'secondary';

export interface ChipProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: ChipVariant;
  tone?: ChipTone;
  dot?: boolean;
}

export function Chip({
  variant = 'soft',
  tone = 'primary',
  dot = false,
  className,
  children,
  ...rest
}: ChipProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-3 py-1',
        'font-display font-semibold uppercase tracking-wider text-label-sm',
        // soft + primary
        variant === 'soft' && tone === 'primary' && 'bg-primary/10 text-primary',
        // solid + primary
        variant === 'solid' && tone === 'primary' && 'bg-primary text-on-primary',
        // soft + secondary
        variant === 'soft' && tone === 'secondary' && 'bg-secondary-container text-on-secondary-container',
        // solid + secondary
        variant === 'solid' && tone === 'secondary' && 'bg-secondary text-on-secondary',
        // neutral (any variant)
        tone === 'neutral' && variant !== 'outline' && 'bg-surface-container text-on-surface-variant',
        // outline (overrides tone for border treatment)
        variant === 'outline' && 'border border-outline-variant text-on-surface-variant bg-transparent',
        className,
      )}
      {...rest}
    >
      {dot && (
        <span
          className="h-1.5 w-1.5 rounded-full bg-current"
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}
