import { type ElementType, type HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export interface RevealProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  delay?: number;
}

export function Reveal({
  as: Tag = 'div',
  delay = 0,
  className,
  children,
  ...rest
}: RevealProps) {
  const reduced = useReducedMotion();
  const { ref, visible } = useScrollReveal();

  if (reduced) {
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    );
  }

  return (
    <Tag
      ref={ref}
      className={cn(
        'transition-[opacity,transform] duration-500 ease-paarambi will-change-[opacity,transform]',
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
        className,
      )}
      style={{ transitionDelay: visible ? `${delay}ms` : '0ms', ...rest.style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
