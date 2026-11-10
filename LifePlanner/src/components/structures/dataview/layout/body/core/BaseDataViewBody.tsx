import type { ReactNode } from 'react'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { BaseDataViewPresentation } from '@/shared/types/app/components/structures/dataview/BaseDataViewTypes'

/**
 * Created at: 18/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Body slot for BaseDataView — hosts the active presentation content.
 */

export type BaseDataViewBodyProps = {
  readonly presentation: BaseDataViewPresentation
  readonly children: ReactNode
  readonly className?: string
}

/**
 * Wraps the active presentation subtree for {@link BaseDataView}.
 */
export function BaseDataViewBody({
  presentation,
  children,
  className,
}: BaseDataViewBodyProps) {
  return (
    <div
      className={joinClassNames(
        'base-data-view-body',
        `base-data-view-body--${presentation}`,
        className,
      )}
      data-presentation={presentation}
    >
      {children}
    </div>
  )
}
