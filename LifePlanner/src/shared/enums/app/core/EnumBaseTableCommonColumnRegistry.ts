import type { BaseTableColumnDefinition } from '@/shared/types/app/components/structures/table/core/BaseTableColumnDefinition'

/**
 * Created at: 01/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Registry of reusable data table column defaults for common API response fields.
 */

export const EnumBaseTableCommonColumn = {
  STATUS: 'status',
  PRIORITY: 'priority',
  START_DATE: 'startDate',
  DUE_DATE: 'dueDate',
  CREATED_AT: 'createdAt',
  UPDATED_AT: 'updatedAt',
} as const

export type BaseTableCommonColumnId =
  (typeof EnumBaseTableCommonColumn)[keyof typeof EnumBaseTableCommonColumn]

/**
 * Default column metadata for fields shared across product modules.
 */
export const EnumBaseTableCommonColumnRegistry: Record<
  BaseTableCommonColumnId,
  BaseTableColumnDefinition
> = {
  [EnumBaseTableCommonColumn.STATUS]: {
    id: EnumBaseTableCommonColumn.STATUS,
    accessorKey: 'status',
    header: 'Status',
    sortable: true,
    hideable: true,
    defaultVisible: true,
    widthPercent: 12,
  },
  [EnumBaseTableCommonColumn.PRIORITY]: {
    id: EnumBaseTableCommonColumn.PRIORITY,
    accessorKey: 'priority',
    header: 'Priority',
    sortable: true,
    hideable: true,
    defaultVisible: true,
    widthPercent: 12,
  },
  [EnumBaseTableCommonColumn.START_DATE]: {
    id: EnumBaseTableCommonColumn.START_DATE,
    accessorKey: 'startDate',
    header: 'Start Date',
    sortable: true,
    hideable: true,
    defaultVisible: false,
    widthPercent: 10,
  },
  [EnumBaseTableCommonColumn.DUE_DATE]: {
    id: EnumBaseTableCommonColumn.DUE_DATE,
    accessorKey: 'dueDate',
    header: 'Due Date',
    sortable: true,
    hideable: true,
    defaultVisible: false,
    widthPercent: 10,
  },
  [EnumBaseTableCommonColumn.CREATED_AT]: {
    id: EnumBaseTableCommonColumn.CREATED_AT,
    accessorKey: 'createdAt',
    header: 'Created At',
    sortable: true,
    hideable: true,
    defaultVisible: true,
    widthPercent: 14,
  },
  [EnumBaseTableCommonColumn.UPDATED_AT]: {
    id: EnumBaseTableCommonColumn.UPDATED_AT,
    accessorKey: 'updatedAt',
    header: 'Updated At',
    sortable: true,
    hideable: true,
    defaultVisible: false,
    widthPercent: 14,
  },
}

/** Stable order when appending missing common columns from the base registry. */
export const BASE_TABLE_COMMON_COLUMN_ORDER: readonly BaseTableCommonColumnId[] = [
  EnumBaseTableCommonColumn.STATUS,
  EnumBaseTableCommonColumn.PRIORITY,
  EnumBaseTableCommonColumn.START_DATE,
  EnumBaseTableCommonColumn.DUE_DATE,
  EnumBaseTableCommonColumn.CREATED_AT,
  EnumBaseTableCommonColumn.UPDATED_AT,
]

/**
 * Returns ordered base common column definitions.
 */
export function getBaseTableCommonColumnList(): readonly BaseTableColumnDefinition[] {
  return BASE_TABLE_COMMON_COLUMN_ORDER.map(
    (columnId) => EnumBaseTableCommonColumnRegistry[columnId],
  )
}
