import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { BaseListProps } from '@/shared/types/app/components/core/list/BaseListTypes'

/**
 * Created at: 07/09/2026
 * Author: Vitor Guimarães TI
 * Description: Accessible vertical list container for settings menus and option rows.
 */
export function BaseList({
  'aria-label': ariaLabel,
  children,
  className,
}: BaseListProps) {
  return (
    <ul className={joinClassNames('base-list', className)} role="list" aria-label={ariaLabel}>
      {children}
    </ul>
  )
}
