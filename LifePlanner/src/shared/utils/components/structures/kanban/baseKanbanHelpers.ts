import type { BaseKanbanColumn } from '@/shared/types/app/components/structures/kanban/BaseKanbanTypes'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Helpers for grouping kanban rows into columns.
 */

/**
 * Rows whose column id matches, in input order.
 */
export function filterRowsForKanbanColumn<TRow>(
  data: readonly TRow[],
  column: BaseKanbanColumn,
  getColumnId: (row: TRow) => string,
): TRow[] {
  return data.filter((row) => getColumnId(row) === column.id)
}

/**
 * Whether a column is at or over its optional WIP limit.
 */
export function isKanbanColumnAtLimit(count: number, limit: number | undefined): boolean {
  return limit != null && count >= limit
}
