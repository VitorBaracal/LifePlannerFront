import type { BaseTableColumnDef } from '@/shared/types/app/components/structures/table/core/BaseTableTypes'
import { getBaseTableCellValue } from '@/shared/utils/components/structures/table/core/getBaseTableCellValue'

/**
 * Created at: 01/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Client-side quick search filter for loaded data table rows (current page only).
 */

/**
 * Returns true when any column value on the row matches the query (case-insensitive).
 */
function rowMatchesQuickSearch<TRow>(
  row: TRow,
  columns: readonly BaseTableColumnDef<TRow>[],
  query: string,
): boolean {
  return columns.some((column) => {
    const value = getBaseTableCellValue(row, column)

    if (value == null || value === '') {
      return false
    }

    return String(value).toLowerCase().includes(query)
  })
}

/**
 * Filters loaded rows by quick search across all column values.
 * Intended for the current API page only — not a global dataset search.
 */
export function filterRowsByQuickSearch<TRow>(
  rows: readonly TRow[],
  columns: readonly BaseTableColumnDef<TRow>[],
  searchQuery: string,
): readonly TRow[] {
  const query = searchQuery.trim().toLowerCase()

  if (!query) {
    return rows
  }

  return rows.filter((row) => rowMatchesQuickSearch(row, columns, query))
}
