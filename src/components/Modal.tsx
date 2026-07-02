import {
  useEffect,
  useRef,
  useId,
  type ReactNode,
  type KeyboardEvent,
} from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/utils/cn';
import { Icon } from '@/components/Icon';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export interface ModalProps {
  /** Controls visibility. */
  open: boolean;
  /** Called when the modal should close (Esc, backdrop click, close button). */
  onClose: () => void;
  /** Dialog title shown in the header. */
  title: string;
  children: ReactNode;
  /** Optional footer slot — rendered below the body, inside the dialog card. */
  footer?: ReactNode;
  /** Width cap. 'md' = max-w-lg (~512px), 'lg' = max-w-2xl (~672px). @default 'md' */
  size?: 'md' | 'lg';
  /**
   * Override the id used for aria-labelledby. When omitted a stable auto-id
   * is generated via useId().
   */
  labelledById?: string;
}

/** Focusable element selectors (standard a11y focus-trap list). */
const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

/**
 * Accessible modal dialog with:
 * - Portal to document.body
 * - Focus trap (Tab / Shift+Tab cycle)
 * - Focus move-in on open, restore on close
 * - Esc closes
 * - Body scroll lock while open
 * - Backdrop click closes
 * - animate-fade-in (skipped when prefers-reduced-motion)
 *
 * @example
 * <Modal open={isOpen} onClose={() => setOpen(false)} title="Book an intro call">
 *   <p>Ready to explore what Paarambi AI can build for you?</p>
 * </Modal>
 */
export function Modal({
  open,
  onClose,
  title,
  children,
  footer,
  size = 'md',
  labelledById,
}: ModalProps) {
  const autoId = useId();
  const titleId = labelledById ?? `modal-title-${autoId}`;

  const dialogRef = useRef<HTMLDivElement>(null);
  /** Element that was focused before the modal opened — restored on close. */
  const returnFocusRef = useRef<Element | null>(null);

  const reducedMotion = useReducedMotion();

  /* ── Body scroll lock ──────────────────────────────────────────────────── */
  useEffect(() => {
    if (!open) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [open]);

  /* ── Focus management ──────────────────────────────────────────────────── */
  useEffect(() => {
    if (open) {
      // Capture the currently-focused element so we can restore it later.
      returnFocusRef.current = document.activeElement;

      // Move focus into the dialog on the next tick (after portal renders).
      const raf = requestAnimationFrame(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        const first = dialog.querySelector<HTMLElement>(FOCUSABLE);
        if (first) {
          first.focus();
        } else {
          dialog.focus();
        }
      });
      return () => cancelAnimationFrame(raf);
    } else {
      // Restore focus to the element that triggered the modal.
      if (returnFocusRef.current instanceof HTMLElement) {
        returnFocusRef.current.focus();
      }
    }
  }, [open]);

  /* ── Keyboard handler ──────────────────────────────────────────────────── */
  function handleKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === 'Escape') {
      e.stopPropagation();
      onClose();
      return;
    }

    if (e.key === 'Tab') {
      const dialog = dialogRef.current;
      if (!dialog) return;

      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => !el.closest('[aria-hidden="true"]'),
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
  }

  /* ── Render ────────────────────────────────────────────────────────────── */
  if (!open) return null;

  return createPortal(
    // Backdrop
    <div
      className="fixed inset-0 z-modal-backdrop bg-on-surface/40 backdrop-blur-sm"
      aria-hidden="true"
      onClick={onClose}
    >
      {/* Dialog — stop click propagation so clicks inside don't close */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={cn(
          // Positioning: centred in the viewport, never wider than viewport - 2rem.
          'fixed left-1/2 top-1/2 z-modal -translate-x-1/2 -translate-y-1/2',
          'w-[calc(100%-2rem)]',
          size === 'md' ? 'max-w-lg' : 'max-w-2xl',
          // Visual
          'bg-surface border border-outline-variant rounded-lg shadow-e2 p-8',
          // Entry animation — omitted when user prefers reduced motion.
          !reducedMotion && 'animate-fade-in',
          // Scroll within the dialog if content is very tall.
          'max-h-[calc(100vh-4rem)] overflow-y-auto',
        )}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {/* Header */}
        <header className="flex items-start justify-between gap-4 mb-6">
          <h2
            id={titleId}
            className="font-display text-headline-md text-on-surface"
          >
            {title}
          </h2>

          <button
            type="button"
            aria-label="Close dialog"
            onClick={onClose}
            className={cn(
              'shrink-0 rounded p-1 text-on-surface-variant',
              'transition-colors duration-150 hover:bg-surface-container hover:text-on-surface',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
            )}
          >
            <Icon name="close" size={20} aria-hidden />
          </button>
        </header>

        {/* Body */}
        <div className="font-body text-body-md text-on-surface">
          {children}
        </div>

        {/* Footer (optional) */}
        {footer && (
          <footer className="mt-8 flex flex-wrap items-center justify-end gap-3">
            {footer}
          </footer>
        )}
      </div>
    </div>,
    document.body,
  );
}
