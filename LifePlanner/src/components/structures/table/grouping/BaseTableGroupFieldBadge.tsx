import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 21/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Group header badge with accent pipe and faded background tint.
 */

type BaseTableGroupFieldBadgeProps = {
  readonly className: string
  readonly label: string
}

/**
 * Renders a grouped section label with a drawn accent pipe and faded tint.
 */
export function BaseTableGroupFieldBadge({
  className,
  label,
}: BaseTableGroupFieldBadgeProps) {
  return (
    <span
      className={joinClassNames(
        'base-table-badge',
        'base-table-badge--group-header',
        className,
      )}
    >
      <span className="base-table-badge__pipe" aria-hidden="true" />
      <span className="base-table-badge__label">{label}</span>
    </span>
  )
}
