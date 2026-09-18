import type { ReactNode } from 'react'

/**
 * Created at: 10/09/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseCheckbox} boolean control.
 */

export type BaseCheckboxProps = {
  readonly checked: boolean
  readonly onCheckedChange: (checked: boolean) => void
  readonly disabled?: boolean
  readonly indeterminate?: boolean
  readonly className?: string
  readonly id?: string
  readonly 'aria-label'?: string
  readonly label?: ReactNode
  /** Renders a full-width padded row with label — for settings lists and drawers. */
  readonly row?: boolean
}
