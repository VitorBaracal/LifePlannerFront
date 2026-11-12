import type { BaseTableFieldPresentation } from '@/shared/enums/app/components/structures/table/core/EnumBaseTableFieldRegistry'
import type { BaseTableColumnDef } from '@/shared/types/app/components/structures/table/core/BaseTableTypes'
import type { BaseTableColumnDefinition } from '@/shared/types/app/components/structures/table/core/BaseTableColumnDefinition'
import {
  getGroupableTableColumnDefinitions,
  resolveBaseTableColumnPresentation,
} from '@/shared/utils/components/structures/table/layout/panels/groups/baseTableGroupsPanelHelpers'
import {
  formatBaseTableFieldLabel,
  normalizeBaseTableFieldToken,
} from '@/shared/utils/components/structures/table/core/baseTableFieldBadgeHelpers'
import { getBaseTableCellValue } from '@/shared/utils/components/structures/table/core/getBaseTableCellValue'

/**
 * Created at: 21/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Helpers for grouping table rows by a discrete column and resolving the active group key.
 */

export type BaseTableRowGroup<TRow> = {
  readonly key: string
  readonly label: string
  readonly rawValue: unknown
  readonly rows: readonly TRow[]
}

const EMPTY_GROUP_KEY = '__empty__'

/**
 * Resolves the primary group column from the current drawer selection.
 * Uses the stable groupable column order when multiple fields are selected.
 */
export function resolvePrimaryGroupColumnId(
  selectedColumnIds: readonly string[],
  columnDefinitions: readonly BaseTableColumnDefinition[],
): string | null {
  if (selectedColumnIds.length === 0) {
    return null
  }

  const groupableColumns = getGroupableTableColumnDefinitions(columnDefinitions)

  for (const column of groupableColumns) {
    if (selectedColumnIds.includes(column.id)) {
      return column.id
    }
  }

  return selectedColumnIds[0] ?? null
}

/**
 * Resolves the field presentation for a group column definition.
 */
export function resolveGroupColumnPresentation(
  columnId: string,
  columnDefinitions: readonly BaseTableColumnDefinition[],
): BaseTableFieldPresentation | undefined {
  const definition = columnDefinitions.find((column) => column.id === columnId)

  if (!definition) {
    return undefined
  }

  return resolveBaseTableColumnPresentation(definition)
}

/**
 * Builds a stable group key for row bucketing.
 */
export function resolveBaseTableRowGroupKey(value: unknown): string {
  const token = normalizeBaseTableFieldToken(value)

  return token || EMPTY_GROUP_KEY
}

/**
 * Groups rows by the value of the selected column.
 */
export function groupTableRowsByColumn<TRow>(
  rows: readonly TRow[],
  column: BaseTableColumnDef<TRow>,
  groupSortOrder?: readonly string[],
): readonly BaseTableRowGroup<TRow>[] {
  const groupedRows = new Map<string, { rawValue: unknown; rows: TRow[] }>()

  for (const row of rows) {
    const rawValue = getBaseTableCellValue(row, column)
    const key = resolveBaseTableRowGroupKey(rawValue)
    const existingGroup = groupedRows.get(key)

    if (existingGroup) {
      existingGroup.rows.push(row)
      continue
    }

    groupedRows.set(key, {
      rawValue,
      rows: [row],
    })
  }

  const groups = Array.from(groupedRows.entries()).map(([key, group]) => ({
    key,
    label: formatBaseTableFieldLabel(group.rawValue),
    rawValue: group.rawValue,
    rows: group.rows,
  }))

  return sortBaseTableRowGroups(groups, groupSortOrder)
}

function sortBaseTableRowGroups<TRow>(
  groups: readonly BaseTableRowGroup<TRow>[],
  groupSortOrder?: readonly string[],
): readonly BaseTableRowGroup<TRow>[] {
  return [...groups].sort((left, right) => {
    if (!groupSortOrder || groupSortOrder.length === 0) {
      return left.label.localeCompare(right.label)
    }

    const leftIndex = groupSortOrder.indexOf(left.key)
    const rightIndex = groupSortOrder.indexOf(right.key)
    const normalizedLeftIndex = leftIndex === -1 ? Number.MAX_SAFE_INTEGER : leftIndex
    const normalizedRightIndex = rightIndex === -1 ? Number.MAX_SAFE_INTEGER : rightIndex

    if (normalizedLeftIndex !== normalizedRightIndex) {
      return normalizedLeftIndex - normalizedRightIndex
    }

    return left.label.localeCompare(right.label)
  })
}
