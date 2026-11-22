import type { BaseTableColumnDefinition } from '@/shared/types/app/components/structures/table/core/BaseTableColumnDefinition'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Enum responsible for task table column identifiers.
 */
export const EnumTaskTableColumn = {
  TITLE: 'title',
  DESCRIPTION: 'description',
  STATUS: 'status',
  PRIORITY: 'priority',
  SPRINT: 'sprint',
  START_DATE: 'startDate',
  DUE_DATE: 'dueDate',
  CREATED_AT: 'createdAt',
} as const

export type EnumTaskTableColumnId =
  (typeof EnumTaskTableColumn)[keyof typeof EnumTaskTableColumn]

export type TaskTableColumnDefinition = BaseTableColumnDefinition & {
  readonly id: EnumTaskTableColumnId
}

/**
 * Registry of task table columns. Common fields inherit defaults from {@link EnumBaseTableCommonColumnRegistry}.
 */
export const EnumTaskTableColumnRegistry: Record<EnumTaskTableColumnId, TaskTableColumnDefinition> = {
  [EnumTaskTableColumn.TITLE]: {
    id: EnumTaskTableColumn.TITLE,
    accessorKey: 'title',
    header: 'Title',
    sortable: true,
    hideable: true,
    defaultVisible: true,
    widthPercent: 26,
  },
  [EnumTaskTableColumn.DESCRIPTION]: {
    id: EnumTaskTableColumn.DESCRIPTION,
    accessorKey: 'description',
    header: 'Description',
    sortable: true,
    hideable: true,
    defaultVisible: false,
    widthPercent: 20,
  },
  [EnumTaskTableColumn.STATUS]: {
    id: EnumTaskTableColumn.STATUS,
    accessorKey: 'status',
    widthPercent: 14,
  },
  [EnumTaskTableColumn.PRIORITY]: {
    id: EnumTaskTableColumn.PRIORITY,
    accessorKey: 'priority',
    widthPercent: 12,
  },
  [EnumTaskTableColumn.SPRINT]: {
    id: EnumTaskTableColumn.SPRINT,
    accessorKey: 'sprint',
    header: 'Sprint',
    sortable: true,
    hideable: true,
    defaultVisible: true,
    widthPercent: 16,
  },
  [EnumTaskTableColumn.START_DATE]: {
    id: EnumTaskTableColumn.START_DATE,
    accessorKey: 'startDate',
    widthPercent: 10,
  },
  [EnumTaskTableColumn.DUE_DATE]: {
    id: EnumTaskTableColumn.DUE_DATE,
    accessorKey: 'dueDate',
    widthPercent: 14,
  },
  [EnumTaskTableColumn.CREATED_AT]: {
    id: EnumTaskTableColumn.CREATED_AT,
    accessorKey: 'createdAt',
    widthPercent: 12,
  },
}

/**
 * Returns the task table columns in display order.
 */
export function getTaskTableColumnList(): readonly TaskTableColumnDefinition[] {
  return [
    EnumTaskTableColumnRegistry[EnumTaskTableColumn.TITLE],
    EnumTaskTableColumnRegistry[EnumTaskTableColumn.DESCRIPTION],
    EnumTaskTableColumnRegistry[EnumTaskTableColumn.STATUS],
    EnumTaskTableColumnRegistry[EnumTaskTableColumn.PRIORITY],
    EnumTaskTableColumnRegistry[EnumTaskTableColumn.SPRINT],
    EnumTaskTableColumnRegistry[EnumTaskTableColumn.START_DATE],
    EnumTaskTableColumnRegistry[EnumTaskTableColumn.DUE_DATE],
    EnumTaskTableColumnRegistry[EnumTaskTableColumn.CREATED_AT],
  ]
}
