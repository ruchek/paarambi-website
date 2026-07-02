import { Toaster as SonnerToaster } from 'sonner';
import type { CSSProperties } from 'react';

/** Site notifications (sonner), themed to the Paarambi light token layer. */
export function Toaster() {
  return (
    <SonnerToaster
      theme="light"
      position="bottom-right"
      closeButton
      gap={12}
      toastOptions={{
        classNames: {
          toast:
            '!bg-surface !border !border-outline-variant !rounded-lg !shadow-e2 font-body text-body-md !text-on-surface',
          title: 'font-display !font-semibold !text-on-surface',
          description: 'font-body !text-on-surface-variant',
          actionButton: '!bg-primary !text-on-primary !rounded-full font-display !font-semibold',
          cancelButton: '!bg-surface-container !text-on-surface-variant !rounded-full',
          closeButton: '!bg-surface !border-outline-variant !text-on-surface-variant',
          icon: '!text-primary',
        },
      }}
      style={
        {
          '--normal-bg': 'var(--color-surface)',
          '--normal-border': 'var(--color-outline-variant)',
          '--normal-text': 'var(--color-on-surface)',
        } as CSSProperties
      }
    />
  );
}

export { toast } from 'sonner';
