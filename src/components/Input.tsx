import { forwardRef, useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

/* ─── Shared prop contract ─────────────────────────────────────── */

interface SharedFieldProps {
  /** Always rendered and linked to the field via htmlFor/id. */
  label: string;
  /** When present, replaces the hint and marks the field as invalid. */
  error?: string;
  /** Supplementary guidance shown below the field (hidden when error is set). */
  hint?: string;
  /** Extra class(es) applied to the outer container div. */
  containerClassName?: string;
}

/* ─── Field class factory ──────────────────────────────────────── */

function fieldClasses(hasError: boolean, extra?: string): string {
  return cn(
    'bg-surface border border-outline rounded-lg px-4 py-3',
    'text-body-md font-body text-on-surface',
    'placeholder:text-on-surface-variant',
    'transition-colors duration-150',
    'focus:border-primary focus:outline-none',
    'w-full',
    hasError && 'border-error focus:border-error',
    extra,
  );
}

/* ─── Input ────────────────────────────────────────────────────── */

export interface InputProps
  extends SharedFieldProps,
    Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> {}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, hint, containerClassName, className, ...rest },
  ref,
) {
  const autoId = useId();
  const fieldId = String(autoId);
  const descId = error || hint ? `${fieldId}-desc` : undefined;
  const hasError = Boolean(error);

  return (
    <div className={cn('flex flex-col gap-2', containerClassName)}>
      <label
        htmlFor={fieldId}
        className="font-display text-label-md font-semibold uppercase tracking-wider text-on-surface-variant"
      >
        {label}
      </label>

      <input
        ref={ref}
        id={fieldId}
        aria-invalid={hasError || undefined}
        aria-describedby={descId}
        className={fieldClasses(hasError, className)}
        {...rest}
      />

      {hasError && (
        <p id={descId} role="alert" className="font-body text-label-sm text-error">
          {error}
        </p>
      )}

      {!hasError && hint && (
        <p id={descId} className="font-body text-label-sm text-on-surface-variant">
          {hint}
        </p>
      )}
    </div>
  );
});

/* ─── Textarea ─────────────────────────────────────────────────── */

export interface TextareaProps
  extends SharedFieldProps,
    Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id'> {
  /** Number of visible text rows. Defaults to 4. */
  rows?: number;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, error, hint, containerClassName, className, rows = 4, ...rest },
  ref,
) {
  const autoId = useId();
  const fieldId = String(autoId);
  const descId = error || hint ? `${fieldId}-desc` : undefined;
  const hasError = Boolean(error);

  return (
    <div className={cn('flex flex-col gap-2', containerClassName)}>
      <label
        htmlFor={fieldId}
        className="font-display text-label-md font-semibold uppercase tracking-wider text-on-surface-variant"
      >
        {label}
      </label>

      <textarea
        ref={ref}
        id={fieldId}
        rows={rows}
        aria-invalid={hasError || undefined}
        aria-describedby={descId}
        className={fieldClasses(hasError, cn('min-h-[120px] resize-y', className))}
        {...rest}
      />

      {hasError && (
        <p id={descId} role="alert" className="font-body text-label-sm text-error">
          {error}
        </p>
      )}

      {!hasError && hint && (
        <p id={descId} className="font-body text-label-sm text-on-surface-variant">
          {hint}
        </p>
      )}
    </div>
  );
});
