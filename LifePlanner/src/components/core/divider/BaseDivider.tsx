import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { BaseDividerProps } from '@/shared/types/app/components/core/divider/BaseDividerTypes'

/**
 * Created at: 10/09/2026
 * Author: Vitor Guimarães TI
 * Description: 1px divider rule for layout sections; supports optional centered label and vertical orientation.
 */
export function BaseDivider({
  className,
  orientation = 'horizontal',
  label,
}: BaseDividerProps) {
  const isVertical = orientation === 'vertical'
  const isLabeled = !isVertical && label != null && label !== ''

  if (isLabeled) {
    return (
      <div
        className={joinClassNames('base-divider', 'base-divider--labeled', className)}
        role="separator"
      >
        {label}
      </div>
    )
  }

  if (isVertical) {
    return (
      <div
        className={joinClassNames('base-divider', 'base-divider--vertical', className)}
        role="separator"
        aria-orientation="vertical"
        aria-hidden="true"
      />
    )
  }

  return <hr className={joinClassNames('base-divider', className)} aria-hidden="true" />
}
