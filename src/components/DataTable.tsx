import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

export interface Column<T> {
  /** Key of the row object to read by default. */
  key: keyof T & string;
  /** Human-readable column header. */
  header: string;
  /** Text alignment for both header and cell. @default 'left' */
  align?: 'left' | 'right' | 'center';
  /**
   * Optional custom renderer — use this for non-primitive values or rich markup.
   * When omitted the value at `key` is coerced to string.
   */
  render?: (row: T) => ReactNode;
  /** Tailwind width class applied to the <th> (e.g. 'w-1/4'). */
  width?: string;
}

export interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  /** Accessible caption — visually hidden but read by screen readers. */
  caption?: string;
  className?: string;
  /**
   * Derive a stable React key per row. Defaults to the row index.
   * Provide this whenever rows have a natural unique identifier.
   */
  getRowKey?: (row: T, index: number) => string | number;
}

const alignClass: Record<NonNullable<Column<unknown>['align']>, string> = {
  left: 'text-left',
  right: 'text-right',
  center: 'text-center',
};

/**
 * Responsive data table. Scrolls horizontally inside its own container so it
 * never causes a page-level horizontal scrollbar at any viewport width.
 *
 * Generic over `T` — pass a typed row interface to get fully type-safe columns.
 *
 * @example
 * <DataTable<ServiceTier>
 *   caption="Paarambi AI service tiers"
 *   columns={columns}
 *   data={tiers}
 *   getRowKey={(r) => r.id}
 * />
 */
export function DataTable<T>({
  columns,
  data,
  caption,
  className,
  getRowKey,
}: DataTableProps<T>) {
  return (
    <div
      className={cn(
        'w-full overflow-x-auto rounded-lg border border-outline-variant',
        className,
      )}
    >
      <table className="w-full border-collapse">
        {caption && (
          <caption className="sr-only">{caption}</caption>
        )}

        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={cn(
                  'border-b border-outline-variant bg-surface-container',
                  'px-6 py-4',
                  'font-display text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant',
                  alignClass[col.align ?? 'left'],
                  col.width,
                )}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.map((row, rowIndex) => {
            const key = getRowKey ? getRowKey(row, rowIndex) : rowIndex;
            return (
              <tr
                key={key}
                className="border-b border-outline-variant/60 last:border-b-0 hover:bg-surface-container transition-colors"
              >
                {columns.map((col) => {
                  const cellContent = col.render
                    ? col.render(row)
                    : String(row[col.key] ?? '');

                  return (
                    <td
                      key={col.key}
                      className={cn(
                        'px-6 py-4',
                        'font-body text-body-md text-on-surface [font-variant-numeric:tabular-nums]',
                        alignClass[col.align ?? 'left'],
                      )}
                    >
                      {cellContent}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
