import type { ReactNode } from 'react'

/**
 * Created at: 03/11/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseRadioGroup} mutually exclusive choice group.
 */

export type BaseRadioGroupProps = {
  readonly name?: string
  readonly 'aria-label'?: string
  readonly value: string
  readonly disabled?: boolean
  readonly children: ReactNode
  readonly legend?: ReactNode
  readonly onChange: (value: string) => void
  readonly className?: string
}

export type BaseRadioGroupContextValue = {
  readonly name: string
  readonly value: string
  readonly disabled: boolean
  readonly onChange: (value: string) => void
}
