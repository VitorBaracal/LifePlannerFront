/**
 * Created at: 10/09/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseDateTimeField} compact datetime picker control.
 */

export type BaseDateTimeFieldSize = 'sm' | 'md' | 'lg'

export type BaseDateTimeFieldProps = {
  readonly size?: BaseDateTimeFieldSize
  readonly name?: string
  readonly ariaLabel?: string
  readonly value?: string
  readonly disabled?: boolean
  readonly required?: boolean
  readonly defaultOpen?: boolean
  readonly label?: string
  readonly hint?: string
  readonly error?: string
  readonly placeholder?: string
  readonly onChange?: (isoValue: string) => void
  readonly onOpenChange?: (open: boolean) => void
  readonly className?: string
}
