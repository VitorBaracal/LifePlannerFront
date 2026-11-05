import type { BaseTableColumnDef } from '@/shared/types/app/components/structures/table/core/BaseTableTypes'

/**
 * Created at: 01/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Filters data table columns by visible ids while preserving registry order.
 */

/**
 * Filters columns by visible ids while preserving registry order.
 */
export function filterVisibleColumns<TRow>(
  columns: readonly BaseTableColumnDef<TRow>[],
  visibleColumnIds: readonly string[],
): readonly BaseTableColumnDef<TRow>[] {
  const visibleIds = new Set(visibleColumnIds)

  return columns.filter((column) => visibleIds.has(column.id))
}
