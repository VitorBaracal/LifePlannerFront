import type { ReactNode } from 'react'

/**
 * Created at: 10/09/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseChoiceChips} single-select pill control.
 */

export type BaseChoiceChipOption<TId extends string = string> = {
  readonly id: TId
  readonly label: string
  readonly tone?: string
  readonly icon?: ReactNode
}

export type BaseChoiceChipsProps<TId extends string = string> = {
  readonly 'aria-label'?: string
  readonly options: readonly BaseChoiceChipOption<TId>[]
  readonly value: TId | null
  readonly label?: string
  readonly onChange: (value: TId) => void
  readonly className?: string
}
