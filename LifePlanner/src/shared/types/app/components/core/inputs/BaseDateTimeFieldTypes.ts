/**
 * Created at: 10/09/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseDateTimeField} compact datetime picker control.
 */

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
  readonly onChange?: (isoValue: string) => void
}
