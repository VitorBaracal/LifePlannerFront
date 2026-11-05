import type {
  BaseTableAlign,
  BaseTableColumnAlignInput,
} from '@/shared/types/app/components/structures/table/core/BaseTableTypes'

/**
 * Created at: 18/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Helpers for {@link BaseTable} sort, selection, and column alignment.
 */

/**
 * Normalizes column alignment input. Defaults to `start` (left in LTR layouts).
 */
export function normalizeBaseTableColumnAlign(
  align?: BaseTableColumnAlignInput,
): BaseTableAlign {
  if (!align || align === 'start' || align === 'left') {
    return 'start'
  }

  if (align === 'center') {
    return 'center'
  }

  return 'end'
}

/**
 * Returns the BEM modifier class for a table head cell alignment.
 */
export function getBaseTableHeadCellAlignClass(
  align?: BaseTableColumnAlignInput,
): string {
  return `base-table__head-cell--align-${normalizeBaseTableColumnAlign(align)}`
}

/**
 * Returns the BEM modifier class for a table body cell alignment.
 */
export function getBaseTableCellAlignClass(
  align?: BaseTableColumnAlignInput,
): string {
  return `base-table__cell--align-${normalizeBaseTableColumnAlign(align)}`
}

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
