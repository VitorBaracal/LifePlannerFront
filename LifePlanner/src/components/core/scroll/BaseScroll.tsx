import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { BaseScrollProps } from '@/shared/types/app/components/core/scroll/BaseScrollTypes'

/**
 * Created at: 23/11/2026
 * Author: Vitor Guimarães TI
 * Description: Scroll region whose thumb follows the module accent and stays thin and rounded.
 */
export function BaseScroll({ orientation = 'vertical', children, className }: BaseScrollProps) {
  return (
    <div className={joinClassNames('base-scroll', `base-scroll--${orientation}`, className)}>
      {children}
    </div>
  )
}
