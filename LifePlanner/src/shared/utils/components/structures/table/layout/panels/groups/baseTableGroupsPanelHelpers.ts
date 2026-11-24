import { EnumBaseTableCommonColumnRegistry } from '@/shared/enums/app/components/structures/table/core/EnumBaseTableCommonColumnRegistry'
import { EnumBaseTableGroupablePresentationRegistry } from '@/shared/enums/app/components/structures/table/core/EnumBaseTableGroupablePresentationRegistry'
import {
  getBaseTableFieldPresentation,
  type BaseTableFieldPresentation,
} from '@/shared/enums/app/components/structures/table/core/EnumBaseTableFieldRegistry'
import type { BaseTableColumnDefinition } from '@/shared/types/app/components/structures/table/core/BaseTableColumnDefinition'
import type { BaseTableGroupableColumnOption } from '@/shared/types/app/components/structures/table/layout/panels/groups/BaseTableGroupsPanelTypes'

/**
 * Created at: 21/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Helpers for resolving groupable columns in {@link BaseTableGroupsPanel}.
 */

/**
 * Resolves the presentation used to decide whether a column can be grouped.
 */
export function resolveBaseTableColumnPresentation(
  column: BaseTableColumnDefinition,
): BaseTableFieldPresentation | undefined {
  return column.presentation ?? getBaseTableFieldPresentation(column.accessorKey)
}

/**
 * Returns whether a column exposes discrete alternatives and can be used as a group key.
 */
export function isBaseTableColumnGroupable(column: BaseTableColumnDefinition): boolean {
  if (column.groupable === false) {
    return false
  }

  if (column.groupable === true) {
    return true
  }

  const presentation = resolveBaseTableColumnPresentation(column)

  return (
    presentation != null &&
    EnumBaseTableGroupablePresentationRegistry.has(presentation)
  )
}

/**
 * Filters registry/definition columns down to groupable options only.
 */
export function getGroupableTableColumnDefinitions(
  columns: readonly BaseTableColumnDefinition[],
): readonly BaseTableColumnDefinition[] {
  return columns.filter(isBaseTableColumnGroupable)
}

/**
 * Resolves the label shown for a groupable column option.
 */
export function resolveGroupableColumnLabel(
  column: BaseTableColumnDefinition,
): string {
  if (column.header) {
    return column.header
  }

  const commonColumn = Object.values(EnumBaseTableCommonColumnRegistry).find(
    (entry) => entry.accessorKey === column.accessorKey,
  )

  return commonColumn?.header ?? column.accessorKey
}

/**
 * Maps groupable column definitions to drawer list options.
 */
export function mapGroupableColumnsToOptions(
  columns: readonly BaseTableColumnDefinition[],
): readonly BaseTableGroupableColumnOption[] {
  return getGroupableTableColumnDefinitions(columns).map((column) => ({
    id: column.id,
    label: resolveGroupableColumnLabel(column),
    presentation: resolveBaseTableColumnPresentation(column),
  }))
}

/**
 * Returns the next selected group column ids after toggling one option.
 */
export function toggleSelectedGroupColumnIds(
  selectedIds: readonly string[],
  columnId: string,
  checked: boolean,
): readonly string[] {
  if (checked) {
    return selectedIds.includes(columnId) ? selectedIds : [...selectedIds, columnId]
  }

  return selectedIds.filter((id) => id !== columnId)
}
