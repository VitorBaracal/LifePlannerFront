import type { ReactNode } from 'react'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 11/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Horizontal frame for the kanban board. Column order stays left to right.
 */

export type BaseKanbanFrameProps = {
  readonly 'aria-label': string
  readonly isLoading?: boolean
  readonly children: ReactNode
  readonly className?: string
}

export function BaseKanbanFrame({
  'aria-label': ariaLabel,
  isLoading = false,
  children,
  className,
}: BaseKanbanFrameProps) {
  return (
    <div
      className={joinClassNames('base-kanban', className)}
      role="list"
      aria-label={ariaLabel}
      aria-busy={isLoading || undefined}
    >
      {children}
    </div>
  )
}
