/**
 * Created at: 04/11/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseNumberStepper} numeric stepper field.
 */

/**
 * Control sizes for {@link BaseNumberStepper} (~32 / 36 / 40px height).
 */
export type BaseNumberStepperSize = 'sm' | 'md' | 'lg'

export type BaseNumberStepperProps = {
  readonly label?: string
  readonly ariaLabel?: string
  readonly className?: string
  readonly name?: string
  /** Controlled numeric value; `null` renders an empty input. */
  readonly value: number | null
  /** Minimum bound; step buttons and blur commit clamp to this floor. */
  readonly min?: number
  /** Maximum bound; step buttons and blur commit clamp to this ceiling. */
  readonly max?: number
  /** Increment applied by step buttons. Defaults to `1`. */
  readonly step?: number
  readonly placeholder?: string
  readonly required?: boolean
  readonly disabled?: boolean
  /** Control height aligned with {@link BaseTextField} (~32 / 36 / 40px). */
  readonly size?: BaseNumberStepperSize
  /** Supporting text below the field; replaced by `error` when present. */
  readonly hint?: string
  readonly error?: string
  /**
   * Emits the next committed number after a step click or blur commit.
   * Always a finite number (never `null`).
   */
  readonly onChange: (next: number) => void
}
