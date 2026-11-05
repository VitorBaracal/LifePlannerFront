import type { BaseTableColumnDef } from '@/shared/types/app/components/structures/table/core/BaseTableTypes'

/**
 * Created at: 07/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Column field row descriptor for the settings fields sub-panel.
 */
export type BaseTableFieldItemDescriptor = {
  readonly id: string
  readonly label: string
  readonly checked: boolean
  readonly hideable: boolean
}

/**
 * Maps table column definitions to checkbox field descriptors for the fields sub-panel.
 */
export function mapColumnsToFieldItems<TRow>(
  columns: readonly BaseTableColumnDef<TRow>[],
  visibleColumnIds: readonly string[],
): readonly BaseTableFieldItemDescriptor[] {
  const visibleSet = new Set(visibleColumnIds)

  return columns.map((column) => ({
    id: column.id,
    label: typeof column.header === 'string' ? column.header : column.id,
    checked: visibleSet.has(column.id),
    hideable: column.hideable !== false,
  }))
}
