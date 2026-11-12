/**
 * Created at: 11/09/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseDateRangeField} inline date range picker.
 */

export type BaseDateRangeFieldProps = {
  readonly startValue?: string
  readonly endValue?: string
  readonly disabled?: boolean
  readonly disablePastDates?: boolean
  readonly fromLabel?: string
  readonly toLabel?: string
  readonly onStartChange?: (isoValue: string) => void
  readonly onEndChange?: (isoValue: string) => void
  readonly className?: string
}
