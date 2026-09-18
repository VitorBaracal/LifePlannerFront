/**
 * Created at: 11/09/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseDateRangeField} inline date range picker.
 */

export type BaseDateRangeFieldProps = {
  readonly className?: string
  readonly disabled?: boolean
  /** When true, calendar days before today cannot be selected. Defaults to true. */
  readonly disablePastDates?: boolean
  readonly fromLabel?: string
  readonly toLabel?: string
  /** ISO 8601 start value stored by the parent form state. */
  readonly startValue?: string
  /** ISO 8601 end value stored by the parent form state. */
  readonly endValue?: string
  readonly onStartChange?: (isoValue: string) => void
  readonly onEndChange?: (isoValue: string) => void
}
