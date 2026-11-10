import type { BaseTableColumnDef } from '@/shared/types/app/components/structures/table/core/BaseTableTypes'

/**
 * Created at: 01/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Returns sortable column options for data table toolbar or header controls.
 */

/**
 * Returns sortable column options for the header sort control.
 */
export function getSortableColumnOptions<TRow>(
  columns: readonly BaseTableColumnDef<TRow>[],
): readonly { readonly id: string; readonly label: string }[] {
  return columns
    .filter((column) => column.sortable)
    .map((column) => ({
      id: column.id,
      label: typeof column.header === 'string' ? column.header : column.id,
    }))
}
