import { formatDateTime } from '@/shared/utils/format/formatDateTime'
import type { BaseTableFieldPresentation } from '@/shared/enums/app/components/structures/table/core/EnumBaseTableFieldRegistry'
import { EnumBaseTableFieldPresentation } from '@/shared/enums/app/components/structures/table/core/EnumBaseTableFieldRegistry'
import {
  formatBaseTableFieldLabel,
  getBaseTablePriorityBadgeClassName,
  getBaseTableStatusBadgeClassName,
} from '@/shared/utils/components/structures/table/core/baseTableFieldBadgeHelpers'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'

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
 * Renders a status pill for table cells.
 */
export function BaseTableStatusCell({ value }: { readonly value: unknown }) {
  if (value == null || value === '') {
    return '—'
  }

  return (
    <span className={joinClassNames('base-table-badge', getBaseTableStatusBadgeClassName(value))}>
      {formatBaseTableFieldLabel(value)}
    </span>
  )
}

/**
 * Renders a priority pill for table cells.
 */
export function BaseTablePriorityCell({ value }: { readonly value: unknown }) {
  if (value == null || value === '') {
    return '—'
  }

  return (
    <span className={joinClassNames('base-table-badge', getBaseTablePriorityBadgeClassName(value))}>
      {formatBaseTableFieldLabel(value)}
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
