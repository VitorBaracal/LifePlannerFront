import type { BaseTableColumnDef } from '@/shared/types/app/components/structures/table/core/BaseTableTypes'

/**
 * Created at: 01/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Returns default visible column ids from column definitions.
 */

/**
 * Returns default visible column ids from column definitions.
 */
export function getDefaultVisibleColumnIds<TRow>(
  columns: readonly BaseTableColumnDef<TRow>[],
): readonly string[] {
  return columns
    .filter((column) => column.defaultVisible !== false)
    .map((column) => column.id)
}
