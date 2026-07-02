import { type HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

export type BentoTone = 'surface' | 'primary' | 'secondary' | 'outline';

export interface BentoGridProps extends HTMLAttributes<HTMLDivElement> {}

export interface BentoItemProps extends HTMLAttributes<HTMLDivElement> {
  colSpan?: 1 | 2 | 3;
  rowSpan?: 1 | 2;
  tone?: BentoTone;
}

export function BentoGrid({ className, children, ...rest }: BentoGridProps) {
  return (
    <div
      className={cn('grid grid-cols-1 md:grid-cols-3 gap-gutter', className)}
      {...rest}
    >
      {children}
    </div>
  );
}

export function BentoItem({
  colSpan = 1,
  rowSpan = 1,
  tone = 'surface',
  className,
  children,
  ...rest
}: BentoItemProps) {
  return (
    <div
      className={cn(
        'rounded-lg p-8 flex flex-col justify-between',
        // Column span — full width on mobile, span on md+
        colSpan === 2 && 'md:col-span-2',
        colSpan === 3 && 'md:col-span-3',
        // Row span — only applied md+
        rowSpan === 2 && 'md:row-span-2',
        // Tone variants
        tone === 'surface' &&
          'bg-surface border border-outline-variant shadow-e1 hover:border-primary transition-colors',
        tone === 'primary' && 'bg-primary text-on-primary',
        tone === 'secondary' && 'bg-secondary text-on-secondary',
        tone === 'outline' && 'border border-outline-variant',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
