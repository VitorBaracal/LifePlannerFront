/**
 * Created at: 03/11/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseSelect} native select control.
 */

/**
 * Control sizes for {@link BaseSelect} (~32 / 36 / 40px height).
 */
export type BaseSelectSize = 'sm' | 'md' | 'lg'

/**
 * Single option for {@link BaseSelect}.
 */
export type BaseSelectOption = {
  readonly value: string
  readonly label: string
  readonly disabled?: boolean
}

export type BaseSelectProps = {
  readonly label?: string
  readonly ariaLabel?: string
  readonly className?: string
  readonly name?: string
  /** Controlled selected value. */
  readonly value?: string
  readonly options: readonly BaseSelectOption[]
  /**
   * Optional empty first option label when no value is selected.
   * Renders a disabled `value=""` option (hidden from the open list when supported).
   */
  readonly placeholder?: string
  readonly required?: boolean
  readonly disabled?: boolean
  /**
   * Native `<select>` has no true readonly; when set, the control is non-interactive
   * (same as disabled) and receives the readonly visual treatment.
   */
  readonly readOnly?: boolean
  /** Control height aligned with {@link BaseTextField} (~32 / 36 / 40px). */
  readonly size?: BaseSelectSize
  /** Supporting text below the field; replaced by `error` when present. */
  readonly hint?: string
  readonly error?: string
  readonly onChange?: (value: string) => void
}
