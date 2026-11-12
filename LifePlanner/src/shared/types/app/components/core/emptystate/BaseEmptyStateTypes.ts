import type { ReactNode } from 'react'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseEmptyState} empty / zero-data
 * illustration primitive (LifePlanner.html `.empty`).
 */

export type BaseEmptyStateTone =
  | 'default'
  | 'neutral'
  | 'success'
  | 'warning'
  | 'danger'
  | 'error'

export type BaseEmptyStateCanonicalTone =
  | 'default'
  | 'neutral'
  | 'success'
  | 'warning'
  | 'danger'

export type BaseEmptyStateProps = {
  readonly tone?: BaseEmptyStateTone
  readonly children?: ReactNode
  readonly title?: ReactNode
  readonly description?: ReactNode
  readonly icon?: ReactNode
  readonly action?: ReactNode
  readonly className?: string
}
