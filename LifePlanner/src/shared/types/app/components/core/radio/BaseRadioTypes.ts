import type { ReactNode } from 'react'

/**
 * Created at: 03/11/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseRadio} single-choice control.
 */

export type BaseRadioProps = {
  readonly row?: boolean
  readonly bare?: boolean
  readonly name?: string
  readonly id?: string
  readonly 'aria-label'?: string
  readonly value: string
  readonly checked?: boolean
  readonly disabled?: boolean
  readonly label?: ReactNode
  readonly description?: ReactNode
  readonly onCheckedChange?: (checked: boolean) => void
  readonly className?: string
}
