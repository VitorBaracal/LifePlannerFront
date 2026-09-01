import { formatDateTime } from '@/shared/utils/format/formatDateTime'
import type { BaseTableFieldPresentation } from '@/shared/enums/app/core/EnumBaseTableFieldRegistry'
import { EnumBaseTableFieldPresentation } from '@/shared/enums/app/core/EnumBaseTableFieldRegistry'

/**
 * Created at: 01/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Shared data table cell renderers for common API field presentations.
 */

/**
 * Renders plain text for table cells.
 */
export function BaseTableTextCell({ value }: { readonly value: unknown }) {
  if (value == null || value === '') {
    return '—'
  }

  return String(value)
}

/**
 * Renders a status badge for table cells.
 */
export function BaseTableStatusCell({ value }: { readonly value: unknown }) {
  if (value == null || value === '') {
    return '—'
  }

  return (
    <span className="base-table-badge base-table-badge--status">{String(value)}</span>
  )
}

/**
 * Renders a priority badge for table cells.
 */
export function BaseTablePriorityCell({ value }: { readonly value: unknown }) {
  if (value == null || value === '') {
    return '—'
  }

  const normalizedPriority = String(value).toLowerCase()

  return (
    <span
      className={`base-table-badge base-table-badge--priority base-table-badge--priority-${normalizedPriority}`}
    >
      {String(value)}
    </span>
  )
}

/**
 * Renders a formatted date-time for table cells.
 */
export function BaseTableDateTimeCell({ value }: { readonly value: unknown }) {
  return formatDateTime(typeof value === 'string' ? value : null)
}

/**
 * Renders a cell using the shared field presentation registry.
 */
export function renderBaseTableFieldCell(
  presentation: BaseTableFieldPresentation,
  value: unknown,
) {
  switch (presentation) {
    case EnumBaseTableFieldPresentation.STATUS:
      return <BaseTableStatusCell value={value} />
    case EnumBaseTableFieldPresentation.PRIORITY:
      return <BaseTablePriorityCell value={value} />
    case EnumBaseTableFieldPresentation.DATETIME:
      return <BaseTableDateTimeCell value={value} />
    case EnumBaseTableFieldPresentation.TEXT:
    default:
      return <BaseTableTextCell value={value} />
  }
}
