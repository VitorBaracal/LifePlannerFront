import { joinClassNames } from '@/shared/utils/components/core/joinClassNames'
import type { BaseDividerProps } from '@/shared/types/app/components/core/divider/BaseDividerTypes'

/**
 * Created at: 10/09/2026
 * Author: Vitor Guimarães TI
 * Description: Horizontal divider line for separating layout sections such as modal header, body, and footer.
 */
export function BaseDivider({ className }: BaseDividerProps) {
  return <hr className={joinClassNames('base-divider', className)} aria-hidden="true" />
}
