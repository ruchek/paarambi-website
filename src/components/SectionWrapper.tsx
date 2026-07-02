import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

export type SectionTone = 'base' | 'low' | 'contrast' | 'inverse';

export interface SectionWrapperProps extends HTMLAttributes<HTMLElement> {
  as?: 'section' | 'div';
  tone?: SectionTone;
  containerClassName?: string;
}

const toneMap: Record<SectionTone, string> = {
  base: 'bg-background',
  low: 'bg-surface-container-low',
  contrast: 'bg-surface-container',
  inverse: 'bg-inverse-surface text-on-inverse',
};

export const SectionWrapper = forwardRef<HTMLElement, SectionWrapperProps>(
  function SectionWrapper(
    { as, tone = 'base', containerClassName, className, children, ...rest },
    ref,
  ) {
    const outerClass = cn('py-section', toneMap[tone], className);
    const inner = (
      <div className={cn('container-app', containerClassName)}>{children}</div>
    );

    if (as === 'div') {
      return (
        <div ref={ref as React.Ref<HTMLDivElement>} className={outerClass} {...rest}>
          {inner}
        </div>
      );
    }

    return (
      <section ref={ref as React.Ref<HTMLElement>} className={outerClass} {...rest}>
        {inner}
      </section>
    );
  },
);
