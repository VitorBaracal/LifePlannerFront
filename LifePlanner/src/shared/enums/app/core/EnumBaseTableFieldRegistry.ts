/**
 * Created at: 01/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Registry of common API field keys mapped to shared data table cell presentations.
 */

export const EnumBaseTableFieldPresentation = {
  TEXT: 'text',
  STATUS: 'status',
  PRIORITY: 'priority',
  DATETIME: 'datetime',
} as const

export type BaseTableFieldPresentation =
  (typeof EnumBaseTableFieldPresentation)[keyof typeof EnumBaseTableFieldPresentation]

/**
 * Registry of common response field keys and their table presentation.
 * Matched by column {@link accessorKey} when building table columns.
 */
export const EnumBaseTableFieldRegistry: Record<string, BaseTableFieldPresentation> = {
  status: EnumBaseTableFieldPresentation.STATUS,
  priority: EnumBaseTableFieldPresentation.PRIORITY,
  createdAt: EnumBaseTableFieldPresentation.DATETIME,
  updatedAt: EnumBaseTableFieldPresentation.DATETIME,
  startDate: EnumBaseTableFieldPresentation.DATETIME,
  dueDate: EnumBaseTableFieldPresentation.DATETIME,
}

/**
 * Returns the shared presentation for a column accessor key, if registered.
 */
export function getBaseTableFieldPresentation(
  accessorKey: string,
): BaseTableFieldPresentation | undefined {
  return EnumBaseTableFieldRegistry[accessorKey]
}
