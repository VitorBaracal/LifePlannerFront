import type { BaseMenuEntry } from '@/shared/types/app/components/core/menu/BaseMenuTypes'
import type {
  BaseKanbanColumn,
  BaseKanbanColumnChange,
} from '@/shared/types/app/components/structures/kanban/BaseKanbanTypes'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Column grouping, drop rules, and the field patch a feature sends on move.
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

/**
 * The column immediately after `currentColumnId`, or null on the last column.
 */
export function resolveNextKanbanColumn(
  columns: readonly BaseKanbanColumn[],
  currentColumnId: string,
): BaseKanbanColumn | null {
  const index = columns.findIndex((column) => column.id === currentColumnId)
  if (index < 0 || index >= columns.length - 1) {
    return null
  }

  return columns[index + 1] ?? null
}

/**
 * A drop is allowed when the card leaves its column and the destination is under its limit.
 */
export function canDropKanbanCard(
  fromColumnId: string,
  toColumnId: string,
  count: number,
  limit: number | undefined,
): boolean {
  return fromColumnId !== toColumnId && !isKanbanColumnAtLimit(count, limit)
}

export type BuildKanbanCardMenuEntriesInput = {
  readonly columns: readonly BaseKanbanColumn[]
  readonly columnCounts: Readonly<Record<string, number>>
  readonly currentColumnId: string
  readonly actions: readonly BaseMenuEntry[]
  readonly onMoveTo?: (columnId: string) => void
  readonly formatMoveLabel?: (columnLabel: string) => string
}

/**
 * Feature actions, then one move item per other column. A full column stays visible and disabled.
 */
export function buildKanbanCardMenuEntries({
  columns,
  columnCounts,
  currentColumnId,
  actions,
  onMoveTo,
  formatMoveLabel,
}: BuildKanbanCardMenuEntriesInput): BaseMenuEntry[] {
  const moveEntries: BaseMenuEntry[] = onMoveTo
    ? columns
        .filter((column) => column.id !== currentColumnId)
        .map((column) => ({
          id: `move-${column.id}`,
          label: formatMoveLabel ? formatMoveLabel(column.label) : column.label,
          disabled: isKanbanColumnAtLimit(columnCounts[column.id] ?? 0, column.limit),
          onSelect: () => onMoveTo(column.id),
        }))
    : []

  if (actions.length === 0) {
    return moveEntries
  }

  if (moveEntries.length === 0) {
    return [...actions]
  }

  return [...actions, { type: 'separator', id: 'kanban-move-separator' }, ...moveEntries]
}

/**
 * Body a feature can send on PUT. The key is the board field and the value is the destination column.
 */
export function buildKanbanFieldPatch(
  change: Pick<BaseKanbanColumnChange<unknown>, 'field' | 'toColumnId'>,
): Record<string, string> {
  return { [change.field]: change.toColumnId }
}
