/**
 * Created at: 04/11/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseNumberStepper} numeric stepper field.
 */

export type BaseNumberStepperSize = 'sm' | 'md' | 'lg'

export type BaseNumberStepperProps = {
  readonly size?: BaseNumberStepperSize
  readonly name?: string
  readonly ariaLabel?: string
  readonly min?: number
  readonly max?: number
  readonly step?: number
  readonly value: number | null
  readonly disabled?: boolean
  readonly required?: boolean
  readonly label?: string
  readonly hint?: string
  readonly error?: string
  readonly placeholder?: string
  readonly onChange: (next: number) => void
  readonly className?: string
}
