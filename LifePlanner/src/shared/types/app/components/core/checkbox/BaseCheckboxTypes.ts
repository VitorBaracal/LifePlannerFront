import type { ReactNode } from 'react'

/**
 * Created at: 10/09/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseCheckbox} boolean control.
 */

export type BaseCheckboxProps = {
  readonly row?: boolean
  readonly bare?: boolean
  readonly id?: string
  readonly 'aria-label'?: string
  readonly checked: boolean
  readonly disabled?: boolean
  readonly indeterminate?: boolean
  readonly label?: ReactNode
  readonly description?: ReactNode
  readonly onCheckedChange: (checked: boolean) => void
  readonly className?: string
}
