import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

export type CardPadding = 'sm' | 'md' | 'lg';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  as?: 'div' | 'article' | 'section';
  interactive?: boolean;
  padding?: CardPadding;
}

const paddingMap: Record<CardPadding, string> = {
  sm: 'p-6',
  md: 'p-8',
  lg: 'p-10',
};

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { as: Tag = 'div', interactive = false, padding = 'md', className, children, ...rest },
  ref,
) {
  return (
    <Tag
      ref={ref}
      className={cn(
        'bg-surface border border-outline-variant rounded-lg shadow-e1',
        paddingMap[padding],
        interactive &&
          'hover:border-primary hover:shadow-e2 transition-[box-shadow,border-color] duration-200 cursor-pointer',
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
});
