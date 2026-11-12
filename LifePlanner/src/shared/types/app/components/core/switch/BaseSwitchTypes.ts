import type { ReactNode } from 'react'

/**
 * Created at: 07/09/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseSwitch} boolean toggle control.
 */

export type BaseSwitchProps = {
  readonly row?: boolean
  readonly id?: string
  readonly 'aria-label'?: string
  readonly 'aria-labelledby'?: string
  readonly checked: boolean
  readonly disabled?: boolean
  readonly label?: ReactNode
  readonly description?: ReactNode
  readonly onCheckedChange: (checked: boolean) => void
  readonly className?: string
}
