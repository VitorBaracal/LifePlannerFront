import type { ReactNode } from 'react'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseProgress} horizontal progress
 * bar primitive (LifePlanner.html `.progress` / `.progress-row`).
 */

export type BaseProgressTone =
  | 'default'
  | 'primary'
  | 'success'
  | 'warning'
  | 'danger'

export type BaseProgressCanonicalTone =
  | 'primary'
  | 'success'
  | 'warning'
  | 'danger'

export type BaseProgressSize = 'md' | 'lg'

export type BaseProgressProps = {
  readonly size?: BaseProgressSize
  readonly tone?: BaseProgressTone
  readonly ariaLabel?: string
  readonly max?: number
  readonly value?: number
  readonly indeterminate?: boolean
  readonly label?: ReactNode
  readonly valueLabel?: ReactNode
  readonly className?: string
}
