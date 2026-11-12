import type { ReactNode } from 'react'
import type { BaseTableColumnDef } from '@/shared/types/app/components/structures/table/core/BaseTableTypes'
import { normalizeBaseTableColumnAlign } from '@/shared/utils/components/structures/table/core/baseTableHelpers'
import { renderBaseTableFieldCell } from '@/components/structures/table/cells/BaseTableFieldCells'
import {
  BASE_TABLE_COMMON_COLUMN_ORDER,
  EnumBaseTableCommonColumnRegistry,
} from '@/shared/enums/app/components/structures/table/core/EnumBaseTableCommonColumnRegistry'
import {
  EnumBaseTableFieldPresentation,
  getBaseTableFieldPresentation,
} from '@/shared/enums/app/components/structures/table/core/EnumBaseTableFieldRegistry'
import type { BaseTableColumnDefinition } from '@/shared/types/app/components/structures/table/core/BaseTableColumnDefinition'

/**
 * Created at: 01/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Builds {@link BaseTableColumnDef} lists from module registries merged with base common columns.
 */

export type BuildTableColumnsOptions = {
  /** When true, appends base common columns missing from the module registry. Defaults to true. */
  readonly extendBaseColumns?: boolean
}

type ModuleTableColumnInput = {
  readonly id: string
  readonly accessorKey?: string
  readonly header?: string
  readonly sortable?: boolean
  readonly hideable?: boolean
  readonly defaultVisible?: boolean
  readonly align?: BaseTableColumnDefinition['align']
  readonly presentation?: BaseTableColumnDefinition['presentation']
  readonly widthPercent?: number
}

/**
 * Merges a module column with base defaults when the accessor key is registered.
 */
function mergeWithBaseColumnDefinition(
  moduleColumn: ModuleTableColumnInput,
): BaseTableColumnDefinition {
  const accessorKey = moduleColumn.accessorKey ?? moduleColumn.id
  const baseColumn = EnumBaseTableCommonColumnRegistry[
    accessorKey as keyof typeof EnumBaseTableCommonColumnRegistry
  ]

  if (!baseColumn) {
    return {
      id: moduleColumn.id,
      accessorKey,
      header: moduleColumn.header ?? moduleColumn.id,
      sortable: moduleColumn.sortable,
      hideable: moduleColumn.hideable,
      defaultVisible: moduleColumn.defaultVisible,
      align: moduleColumn.align,
      presentation: moduleColumn.presentation,
      widthPercent: moduleColumn.widthPercent,
    }
  }

  return {
    ...baseColumn,
    ...moduleColumn,
    id: moduleColumn.id,
    accessorKey,
    header: moduleColumn.header ?? baseColumn.header,
    presentation: moduleColumn.presentation ?? baseColumn.presentation,
  }
}

/**
 * Resolves the final ordered column definitions for a table.
 */
export function resolveTableColumnDefinitions(
  moduleColumns: readonly ModuleTableColumnInput[],
  options: BuildTableColumnsOptions = {},
): readonly BaseTableColumnDefinition[] {
  const extendBaseColumns = options.extendBaseColumns ?? true
  const mergedModuleColumns = moduleColumns.map((column) => mergeWithBaseColumnDefinition(column))
  const definedAccessorKeys = new Set(mergedModuleColumns.map((column) => column.accessorKey))

  if (!extendBaseColumns) {
    return mergedModuleColumns
  }

  const appendedBaseColumns = BASE_TABLE_COMMON_COLUMN_ORDER.filter(
    (columnId) => !definedAccessorKeys.has(columnId),
  ).map((columnId) => EnumBaseTableCommonColumnRegistry[columnId])

  return [...mergedModuleColumns, ...appendedBaseColumns]
}

/**
 * Resolves the presentation used to render a column cell.
 */
function resolveColumnPresentation(
  definition: BaseTableColumnDefinition,
): typeof EnumBaseTableFieldPresentation[keyof typeof EnumBaseTableFieldPresentation] {
  if (definition.presentation) {
    return definition.presentation
  }

  return getBaseTableFieldPresentation(definition.accessorKey) ?? EnumBaseTableFieldPresentation.TEXT
}

/**
 * Builds {@link BaseTableColumnDef} entries with shared cell renderers for common fields.
 */
export function buildTableColumnsFromDefinitions<TRow>(
  moduleColumns: readonly ModuleTableColumnInput[],
  options?: BuildTableColumnsOptions,
): readonly BaseTableColumnDef<TRow>[] {
  return resolveTableColumnDefinitions(moduleColumns, options).map((definition) => ({
    id: definition.id,
    header: definition.header ?? definition.id,
    accessorKey: definition.accessorKey as keyof TRow & string,
    sortable: definition.sortable,
    hideable: definition.hideable,
    defaultVisible: definition.defaultVisible,
    align: normalizeBaseTableColumnAlign(definition.align),
    widthPercent: definition.widthPercent,
    cell: ({ value }): ReactNode => {
      const presentation = resolveColumnPresentation(definition)
      return renderBaseTableFieldCell(presentation, value)
    },
  }))
}
