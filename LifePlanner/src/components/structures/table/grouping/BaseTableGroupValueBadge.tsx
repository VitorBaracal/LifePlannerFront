import {
  EnumBaseTableFieldPresentation,
  type BaseTableFieldPresentation,
} from '@/shared/enums/app/components/structures/table/core/EnumBaseTableFieldRegistry'
import { BaseTableGroupFieldBadge } from '@/components/structures/table/grouping/BaseTableGroupFieldBadge'
import {
  formatBaseTableFieldLabel,
  getBaseTablePriorityBadgeClassName,
  getBaseTableStatusBadgeClassName,
} from '@/shared/utils/components/structures/table/core/baseTableFieldBadgeHelpers'

/**
 * Created at: 21/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Colored badge for grouped list section headers using shared field presentations.
 */

type BaseTableGroupValueBadgeProps = {
  readonly presentation?: BaseTableFieldPresentation
  readonly value: unknown
}

/**
 * Renders a group header badge with the same colors used in table cells.
 */
export function BaseTableGroupValueBadge({
  presentation,
  value,
}: BaseTableGroupValueBadgeProps) {
  const label = formatBaseTableFieldLabel(value)

  switch (presentation) {
    case EnumBaseTableFieldPresentation.PRIORITY:
      return (
        <BaseTableGroupFieldBadge
          className={getBaseTablePriorityBadgeClassName(value)}
          label={label}
        />
      )
    case EnumBaseTableFieldPresentation.STATUS:
      return (
        <BaseTableGroupFieldBadge
          className={getBaseTableStatusBadgeClassName(value)}
          label={label}
        />
      )
    default:
      return <span className="base-table-grouped__value-label">{label}</span>
  }
}
