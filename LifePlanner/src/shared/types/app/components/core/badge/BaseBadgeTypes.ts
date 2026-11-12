import type { ReactNode } from 'react'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseBadge} compact label primitive.
 */

export type BaseBadgeVariant =
  | 'neutral'
  | 'primary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'error'
  | 'info'
  | 'outline'

export type BaseBadgeCanonicalVariant =
  | 'neutral'
  | 'primary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | 'outline'

export type BaseBadgeSize = 'sm' | 'md'

export type BaseBadgeProps = {
  readonly variant?: BaseBadgeVariant
  readonly size?: BaseBadgeSize
  readonly count?: boolean
  readonly dot?: boolean
  readonly children?: ReactNode
  readonly icon?: ReactNode
  readonly className?: string
}
