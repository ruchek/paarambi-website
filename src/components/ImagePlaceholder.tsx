import type { CSSProperties } from 'react';
import { cn } from '@/utils/cn';
import { Icon } from '@/components/Icon';
import type { IconName } from '@/components/Icon';

export interface ImagePlaceholderProps {
  /** Alt text — required for all paths (real img + placeholder role="img"). */
  alt: string;
  /** If provided, renders a real <img>; otherwise renders a styled placeholder. */
  src?: string;
  /**
   * CSS aspect-ratio value passed to style.
   * @default '16/9'
   */
  aspect?: string;
  /** Icon shown in placeholder state. @default 'spark' */
  icon?: IconName;
  /** Native img loading attribute. @default 'lazy' */
  loading?: 'lazy' | 'eager';
  className?: string;
  /** Apply CSS grayscale filter that lifts on hover (real image only). */
  grayscale?: boolean;
  /** Black-toned monochrome treatment (CSS filter) — for reused brand imagery. */
  mono?: boolean;
}

/**
 * Stable-layout image slot: renders a real <img> when `src` is provided, or a
 * token-styled stand-in that keeps exactly the same footprint (no CLS).
 */
export function ImagePlaceholder({
  alt,
  src,
  aspect = '16/9',
  icon = 'spark',
  loading = 'lazy',
  className,
  grayscale = false,
  mono = false,
}: ImagePlaceholderProps) {
  const frameClasses = cn(
    'relative w-full overflow-hidden rounded-lg border border-outline-variant',
    className,
  );

  const frameStyle: CSSProperties = { aspectRatio: aspect };

  if (src) {
    return (
      <div className={frameClasses} style={frameStyle}>
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          className={cn(
            'absolute inset-0 h-full w-full object-cover',
            mono && 'img-mono transition-[filter] duration-700 hover:[filter:none]',
            grayscale && !mono && 'grayscale transition-all duration-700 hover:grayscale-0',
          )}
        />
      </div>
    );
  }

  // No src — render a token-styled placeholder that preserves layout space.
  return (
    <div
      className={cn(frameClasses, 'bg-surface-container flex items-center justify-center')}
      style={{
        ...frameStyle,
        backgroundImage: `linear-gradient(135deg, var(--color-surface-container) 0%, rgb(var(--color-primary-rgb) / 0.06) 100%)`,
      }}
      role="img"
      aria-label={alt}
    >
      <Icon
        name={icon}
        size={40}
        className="text-on-surface-variant opacity-40"
        aria-hidden
      />
    </div>
  );
}
