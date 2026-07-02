import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { Icon } from '@/components/Icon';

/* ─── Checkbox ─────────────────────────────────────────────────── */

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'id'> {
  /** Label content — may include inline elements such as links. */
  label: ReactNode;
  /** When set the border turns error-red and an alert message is shown below. */
  error?: string;
  /** Extra class(es) applied to the outer container div. */
  containerClassName?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, error, containerClassName, className, ...rest },
  ref,
) {
  const autoId = useId();
  const fieldId = String(autoId);
  const descId = error ? `${fieldId}-desc` : undefined;
  const hasError = Boolean(error);

  return (
    <div className={cn('flex flex-col gap-2', containerClassName)}>
      <div className="flex items-start gap-3">
        {/* Checkbox wrapper — position:relative so the icon can be centred */}
        <div className="relative mt-0.5 shrink-0">
          <input
            ref={ref}
            type="checkbox"
            id={fieldId}
            aria-invalid={hasError || undefined}
            aria-describedby={descId}
            className={cn(
              // Sizing & shape
              'peer h-5 w-5 appearance-none rounded-sm border',
              'bg-surface',
              // Colours — default / error / checked
              hasError ? 'border-error' : 'border-outline',
              'checked:bg-primary checked:border-primary',
              // Focus ring — honour keyboard nav, skip on mouse
              'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
              // Smooth tick reveal
              'transition-colors duration-150',
              'cursor-pointer',
              className,
            )}
            {...rest}
          />

          {/* Check icon — centred, revealed only when checked */}
          <span
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute inset-0 flex items-center justify-center',
              'text-on-primary opacity-0 peer-checked:opacity-100 transition-opacity duration-150',
            )}
          >
            <Icon name="check" size={14} />
          </span>
        </div>

        <label
          htmlFor={fieldId}
          className="font-body text-body-md text-on-surface-variant cursor-pointer leading-snug"
        >
          {label}
        </label>
      </div>

      {hasError && (
        <p id={descId} role="alert" className="font-body text-label-sm text-error">
          {error}
        </p>
      )}
    </div>
  );
});
