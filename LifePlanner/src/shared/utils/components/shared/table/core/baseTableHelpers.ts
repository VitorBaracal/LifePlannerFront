/**
 * Created at: 18/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Helpers for {@link BaseTable} sort and row selection state transitions.
 */

export type BaseTableSortState = {
  readonly columnId: string
  readonly direction: 'asc' | 'desc'
} | null

/**
 * Resolves the next sort state after a sortable column header is clicked.
 */
export function resolveNextBaseTableSort(
  currentSort: BaseTableSortState,
  columnId: string,
): BaseTableSortState {
  if (!currentSort || currentSort.columnId !== columnId) {
    return { columnId, direction: 'asc' }
  }

  if (currentSort.direction === 'asc') {
    return { columnId, direction: 'desc' }
  }

  return null
}

/**
 * Resolves the next row selection list after toggling select-all.
 */
export function resolveBaseTableToggleAllSelection<TId extends string>(
  allSelected: boolean,
  allRowIds: readonly TId[],
): readonly TId[] {
  return allSelected ? [] : allRowIds
}

/**
 * Resolves the next row selection list after toggling one row.
 */
export function resolveBaseTableToggleRowSelection<TId extends string>(
  selectedRowIds: readonly TId[],
  rowId: TId,
  isSelected: boolean,
): readonly TId[] {
  if (isSelected) {
    return selectedRowIds.filter((id) => id !== rowId)
  }

  return [...selectedRowIds, rowId]
}
