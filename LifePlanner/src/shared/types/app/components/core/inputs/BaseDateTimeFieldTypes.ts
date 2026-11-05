/**
 * Created at: 10/09/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseDateTimeField} compact datetime picker control.
 */

/**
 * Control sizes for {@link BaseDateTimeField} (~32 / 36 / 40px trigger height).
 */
export type BaseDateTimeFieldSize = 'sm' | 'md' | 'lg'

export type BaseDateTimeFieldProps = {
  readonly label?: string
  readonly ariaLabel?: string
  readonly className?: string
  readonly name?: string
  /** ISO 8601 value stored by the parent form state. */
  readonly value?: string
  readonly placeholder?: string
  readonly required?: boolean
  readonly disabled?: boolean
  /** Control height aligned with {@link BaseTextField} (~32 / 36 / 40px). */
  readonly size?: BaseDateTimeFieldSize
  /** Supporting text below the field; replaced by `error` when present. */
  readonly hint?: string
  /** Validation message; paints the trigger with the error border treatment. */
  readonly error?: string
  readonly onChange?: (isoValue: string) => void
}
