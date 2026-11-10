import type { ReactNode } from 'react'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseAlert} inline page/form alert primitive.
 */

export type BaseAlertTone =
  | 'success'
  | 'info'
  | 'warning'
  | 'error'
  | 'danger'

export type BaseAlertCanonicalTone = 'success' | 'info' | 'warning' | 'error'

export type BaseAlertProps = {
  readonly tone?: BaseAlertTone
  readonly dismissAriaLabel?: string
  readonly children?: ReactNode
  readonly title?: ReactNode
  readonly description?: ReactNode
  readonly icon?: ReactNode
  readonly action?: ReactNode
  readonly onDismiss?: () => void
  readonly className?: string
}
