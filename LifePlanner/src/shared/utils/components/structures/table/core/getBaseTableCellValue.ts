import type { BaseTableColumnDef } from '@/shared/types/app/components/structures/table/core/BaseTableTypes'

/**
 * Created at: 01/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Resolves a data table cell value from row data and a column definition.
 */

/**
 * Resolves a column cell value from row data.
 */
export function getBaseTableCellValue<TRow>(
  row: TRow,
  column: BaseTableColumnDef<TRow>,
): unknown {
  if (column.accessorFn) {
    return column.accessorFn(row)
  }

  if (column.accessorKey) {
    return row[column.accessorKey as keyof TRow]
  }

  return undefined
}
