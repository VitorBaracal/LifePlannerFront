/**
 * Created at: 03/11/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseSelect} native select control.
 */

export type BaseSelectSize = 'sm' | 'md' | 'lg'

export type BaseSelectOption = {
  readonly value: string
  readonly label: string
  readonly disabled?: boolean
}

export type BaseSelectProps = {
  readonly size?: BaseSelectSize
  readonly name?: string
  readonly ariaLabel?: string
  readonly options: readonly BaseSelectOption[]
  readonly value?: string
  readonly disabled?: boolean
  readonly readOnly?: boolean
  readonly required?: boolean
  readonly label?: string
  readonly hint?: string
  readonly error?: string
  readonly placeholder?: string
  readonly onChange?: (value: string) => void
  readonly className?: string
}
