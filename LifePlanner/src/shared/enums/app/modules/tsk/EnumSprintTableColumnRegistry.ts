import type { BaseTableColumnDefinition } from '@/shared/types/app/components/structures/table/core/BaseTableColumnDefinition'

/**
 * Created at: 31/08/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Enum responsible for sprint table column identifiers.
 */
export const EnumSprintTableColumn = {
  NAME: 'name',
  DESCRIPTION: 'description',
  STATUS: 'status',
  PRIORITY: 'priority',
  START_DATE: 'startDate',
  DUE_DATE: 'dueDate',
  CREATED_AT: 'createdAt',
} as const

export type EnumSprintTableColumnId =
  (typeof EnumSprintTableColumn)[keyof typeof EnumSprintTableColumn]

export type SprintTableColumnDefinition = BaseTableColumnDefinition & {
  readonly id: EnumSprintTableColumnId
}

/**
 * Registry of sprint table columns. Common fields inherit defaults from {@link EnumBaseTableCommonColumnRegistry}.
 */
export const EnumSprintTableColumnRegistry: Record<
  EnumSprintTableColumnId,
  SprintTableColumnDefinition
> = {
  [EnumSprintTableColumn.NAME]: {
    id: EnumSprintTableColumn.NAME,
    accessorKey: 'name',
    header: 'Name',
    sortable: true,
    hideable: true,
    defaultVisible: true,
    widthPercent: 22,
  },
  [EnumSprintTableColumn.DESCRIPTION]: {
    id: EnumSprintTableColumn.DESCRIPTION,
    accessorKey: 'description',
    header: 'Description',
    sortable: true,
    hideable: true,
    defaultVisible: true,
    widthPercent: 24,
  },
  [EnumSprintTableColumn.STATUS]: {
    id: EnumSprintTableColumn.STATUS,
    accessorKey: 'status',
    widthPercent: 12,
  },
  [EnumSprintTableColumn.PRIORITY]: {
    id: EnumSprintTableColumn.PRIORITY,
    accessorKey: 'priority',
    widthPercent: 12,
  },
  [EnumSprintTableColumn.START_DATE]: {
    id: EnumSprintTableColumn.START_DATE,
    accessorKey: 'startDate',
    widthPercent: 8,
  },
  [EnumSprintTableColumn.DUE_DATE]: {
    id: EnumSprintTableColumn.DUE_DATE,
    accessorKey: 'dueDate',
    widthPercent: 8,
  },
  [EnumSprintTableColumn.CREATED_AT]: {
    id: EnumSprintTableColumn.CREATED_AT,
    accessorKey: 'createdAt',
    widthPercent: 14,
  },
}

/**
 * Returns the sprint table columns in display order.
 */
export function getSprintTableColumnList(): readonly SprintTableColumnDefinition[] {
  return [
    EnumSprintTableColumnRegistry[EnumSprintTableColumn.NAME],
    EnumSprintTableColumnRegistry[EnumSprintTableColumn.DESCRIPTION],
    EnumSprintTableColumnRegistry[EnumSprintTableColumn.STATUS],
    EnumSprintTableColumnRegistry[EnumSprintTableColumn.PRIORITY],
    EnumSprintTableColumnRegistry[EnumSprintTableColumn.START_DATE],
    EnumSprintTableColumnRegistry[EnumSprintTableColumn.DUE_DATE],
    EnumSprintTableColumnRegistry[EnumSprintTableColumn.CREATED_AT],
  ]
}
