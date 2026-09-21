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
 * Renders plain status text for table cells.
 */
export function BaseTableStatusCell({ value }: { readonly value: unknown }) {
  return <BaseTableTextCell value={value} />
}

/**
 * Renders a priority pill for table cells.
 */
export function BaseTablePriorityCell({ value }: { readonly value: unknown }) {
  if (value == null || value === '') {
    return '—'
  }

  const normalizedPriority = String(value).toLowerCase()
  const label = normalizedPriority.charAt(0).toUpperCase() + normalizedPriority.slice(1)

  return (
    <span
      className={`base-table-badge base-table-badge--priority base-table-badge--priority-${normalizedPriority}`}
    >
      {label}
    </span>
  )
}

/**
 * Renders a formatted date-time for table cells.
 */
export function BaseTableDateTimeCell({ value }: { readonly value: unknown }) {
  return (
    <span className="base-table__cell--muted">
      {formatDateTime(typeof value === 'string' ? value : null)}
    </span>
  )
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
