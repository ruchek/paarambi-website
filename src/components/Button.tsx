import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/utils/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'md' | 'lg';

/** Shared class contract for button-styled elements (incl. link-buttons). */
export function buttonClasses(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
  className?: string,
): string {
  return cn(
    'inline-flex items-center justify-center gap-2 rounded-full font-display font-semibold',
    'transition-[background-color,box-shadow,transform,border-color,color] duration-200 ease-paarambi',
    'motion-safe:active:scale-[0.98]',
    'focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50',
    size === 'lg' ? 'px-8 py-3.5 text-body-lg' : 'px-6 py-2.5 text-body-md',
    variant === 'primary' && 'bg-primary text-on-primary shadow-primary hover:bg-primary-hover',
    variant === 'secondary' &&
      'border border-outline bg-surface text-on-surface hover:border-primary hover:text-primary',
    variant === 'ghost' && 'text-primary hover:bg-primary-container',
    className,
  );
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', leftIcon, rightIcon, className, children, type = 'button', ...rest },
  ref,
) {
  return (
    <button ref={ref} type={type} className={buttonClasses(variant, size, className)} {...rest}>
      {leftIcon}
      {children}
      {rightIcon}
    </button>
  );
});
