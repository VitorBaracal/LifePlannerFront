/**
 * Created at: 11/09/2026
 * Author: Vitor Guimarães TI
 * Description: Helpers for {@link BaseDateRangeField} calendar range selection and endpoint labels.
 */

import {
  addCalendarMonth,
  buildIsoFromDateTimeParts,
  createDefaultTwelveHourTime,
  formatCalendarMonthYearLabel,
  formatDateTimeHourInputValue,
  formatDateTimeMinuteInputValue,
  formatDateTimeSummaryTime,
  isSameCalendarDay,
  normalizeMinuteInput,
  normalizeTwelveHourInput,
  subtractCalendarMonth,
  toTwentyFourHourTime,
  toTwelveHourTime,
  type CalendarDayCell,
  type DateTimeParts,
  type Meridiem,
  type TwelveHourTimeParts,
} from '@/shared/utils/components/core/inputs/dateTimeFieldHelpers'

export { addCalendarMonth, formatCalendarMonthYearLabel, subtractCalendarMonth }

export type DateRangeDayState =
  | 'range-start'
  | 'range-end'
  | 'range-single'
  | 'in-range'
  | null

export type CalendarMonthGridCell = CalendarDayCell | null

export type DateRangeSelectionChange = {
  readonly startIso: string
  readonly endIso: string
}

const CALENDAR_MONTH_GRID_WEEKS = 6
const DEFAULT_DATE_RANGE_HOUR = 9
const DEFAULT_DATE_RANGE_MINUTE = 0

/**
 * Returns today's local calendar day parts.
 */
export function getTodayCalendarDay(): Pick<DateTimeParts, 'year' | 'month' | 'day'> {
  const today = new Date()

  return {
    year: today.getFullYear(),
    month: today.getMonth(),
    day: today.getDate(),
  }
}

/**
 * Builds a month grid containing only the requested month days plus empty padding cells.
 */
export function buildCalendarMonthGridCurrentMonthOnly(
  year: number,
  month: number,
): readonly CalendarMonthGridCell[] {
  const firstDayOfMonth = new Date(year, month, 1)
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const leadingBlankCount = firstDayOfMonth.getDay()
  const cells: CalendarMonthGridCell[] = []

  for (let index = 0; index < leadingBlankCount; index += 1) {
    cells.push(null)
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push({
      year,
      month,
      day,
      inCurrentMonth: true,
    })
  }

  const minimumCellCount = CALENDAR_MONTH_GRID_WEEKS * 7

  while (cells.length < minimumCellCount) {
    cells.push(null)
  }

  return cells
}

/**
 * Returns whether a calendar day is strictly before today in local time.
 */
export function isCalendarDayBeforeToday(
  day: Pick<DateTimeParts, 'year' | 'month' | 'day'>,
  today: Pick<DateTimeParts, 'year' | 'month' | 'day'> = getTodayCalendarDay(),
): boolean {
  return toDateOrdinal(day) < toDateOrdinal(today)
}

export type CalendarMonthOption = {
  readonly index: number
  readonly label: string
}

/**
 * Returns whether an entire calendar month ends before today.
 */
export function isCalendarMonthBeforeToday(
  year: number,
  month: number,
  today: Pick<DateTimeParts, 'year' | 'month' | 'day'> = getTodayCalendarDay(),
): boolean {
  return year < today.year || (year === today.year && month < today.month)
}

/**
 * Returns whether an entire calendar year ends before today.
 */
export function isCalendarYearBeforeToday(
  year: number,
  today: Pick<DateTimeParts, 'year' | 'month' | 'day'> = getTodayCalendarDay(),
): boolean {
  return year < today.year
}

/**
 * Returns whether a calendar day should be disabled when past dates are blocked.
 */
export function shouldDisablePastCalendarDay(
  disablePastDates: boolean,
  day: Pick<DateTimeParts, 'year' | 'month' | 'day'>,
  today: Pick<DateTimeParts, 'year' | 'month' | 'day'> = getTodayCalendarDay(),
): boolean {
  return disablePastDates && isCalendarDayBeforeToday(day, today)
}

/**
 * Returns whether a calendar year should be disabled when past dates are blocked.
 */
export function shouldDisablePastCalendarYear(
  disablePastDates: boolean,
  year: number,
  today: Pick<DateTimeParts, 'year' | 'month' | 'day'> = getTodayCalendarDay(),
): boolean {
  return disablePastDates && isCalendarYearBeforeToday(year, today)
}

/**
 * Builds localized month labels for the month picker overlay.
 */
export function buildCalendarMonthOptions(): readonly CalendarMonthOption[] {
  return Array.from({ length: 12 }, (_, index) => ({
    index,
    label: new Date(2000, index, 1).toLocaleDateString('en-US', {
      month: 'long',
    }),
  }))
}

/**
 * Builds a fixed-length year range centered on the requested anchor year.
 */
export function buildCalendarYearRange(
  anchorYear: number,
  span = 24,
): readonly number[] {
  const startYear = anchorYear - Math.floor(span / 2)

  return Array.from({ length: span }, (_, index) => startYear + index)
}

/**
 * Returns whether the calendar can navigate to the previous month without
 * leaving only past dates when past selection is disabled.
 */
export function canNavigateToPreviousMonth(
  viewYear: number,
  viewMonth: number,
  today: Pick<DateTimeParts, 'year' | 'month' | 'day'> = getTodayCalendarDay(),
): boolean {
  return viewYear > today.year || (viewYear === today.year && viewMonth > today.month)
}

/**
 * Converts calendar day parts into a sortable ordinal for range comparisons.
 */
export function toDateOrdinal(
  parts: Pick<DateTimeParts, 'year' | 'month' | 'day'>,
): number {
  return parts.year * 10_000 + parts.month * 100 + parts.day
}

/**
 * Returns whether a day falls strictly between two ordered calendar days.
 */
export function isDayBetweenRange(
  day: Pick<DateTimeParts, 'year' | 'month' | 'day'>,
  rangeStart: Pick<DateTimeParts, 'year' | 'month' | 'day'>,
  rangeEnd: Pick<DateTimeParts, 'year' | 'month' | 'day'>,
): boolean {
  const dayOrdinal = toDateOrdinal(day)
  const startOrdinal = toDateOrdinal(rangeStart)
  const endOrdinal = toDateOrdinal(rangeEnd)

  return dayOrdinal > startOrdinal && dayOrdinal < endOrdinal
}

/**
 * Resolves range styling state for a calendar day cell.
 */
export function resolveDateRangeDayState(
  day: CalendarDayCell,
  startParts: DateTimeParts | null,
  endParts: DateTimeParts | null,
): DateRangeDayState {
  if (!day.inCurrentMonth) {
    return null
  }

  if (!startParts) {
    return null
  }

  if (!endParts) {
    return isSameCalendarDay(day, startParts) ? 'range-start' : null
  }

  const [rangeStart, rangeEnd] =
    toDateOrdinal(startParts) <= toDateOrdinal(endParts)
      ? [startParts, endParts]
      : [endParts, startParts]

  if (isSameCalendarDay(day, rangeStart) && isSameCalendarDay(day, rangeEnd)) {
    return 'range-single'
  }

  if (isSameCalendarDay(day, rangeStart)) {
    return 'range-start'
  }

  if (isSameCalendarDay(day, rangeEnd)) {
    return 'range-end'
  }

  if (isDayBetweenRange(day, rangeStart, rangeEnd)) {
    return 'in-range'
  }

  return null
}

/**
 * Resolves the calendar view month from the current range selection.
 */
export function resolveDateRangeCalendarView(
  startParts: DateTimeParts | null,
  endParts: DateTimeParts | null,
  fallback: Pick<DateTimeParts, 'year' | 'month'> = getTodayCalendarDay(),
): Pick<DateTimeParts, 'year' | 'month'> {
  const anchor = startParts ?? endParts ?? fallback

  return {
    year: anchor.year,
    month: anchor.month,
  }
}

/**
 * Builds an ISO value for a selected calendar day using endpoint time when available.
 */
export function buildDateRangeDayIso(
  day: Pick<DateTimeParts, 'year' | 'month' | 'day'>,
  timeSource: DateTimeParts | null,
): string {
  const fallbackTime = timeSource ?? {
    year: day.year,
    month: day.month,
    day: day.day,
    hours: DEFAULT_DATE_RANGE_HOUR,
    minutes: DEFAULT_DATE_RANGE_MINUTE,
  }

  return buildIsoFromDateTimeParts({
    year: day.year,
    month: day.month,
    day: day.day,
    hours: fallbackTime.hours,
    minutes: fallbackTime.minutes,
  })
}

/**
 * Resolves the next start/end ISO values after a calendar day is selected.
 */
export function resolveDateRangeSelectionChange(
  day: CalendarDayCell,
  startParts: DateTimeParts | null,
  endParts: DateTimeParts | null,
  startValue: string,
): DateRangeSelectionChange {
  const clickedIso = buildDateRangeDayIso(day, startParts ?? endParts)

  if (!startParts || (startParts && endParts)) {
    return {
      startIso: clickedIso,
      endIso: '',
    }
  }

  const clickedOrdinal = toDateOrdinal(day)
  const startOrdinal = toDateOrdinal(startParts)

  if (clickedOrdinal < startOrdinal) {
    return {
      startIso: clickedIso,
      endIso: startValue,
    }
  }

  return {
    startIso: startValue,
    endIso: buildDateRangeDayIso(day, endParts ?? startParts),
  }
}

/**
 * Builds an ISO value after an endpoint time edit.
 */
export function buildDateRangeEndpointTimeIso(
  currentParts: DateTimeParts,
  nextTime: TwelveHourTimeParts,
): string {
  const { hours, minutes } = toTwentyFourHourTime(nextTime)

  return buildIsoFromDateTimeParts({
    ...currentParts,
    hours,
    minutes,
  })
}

/**
 * Formats a calendar month label for the dual-calendar header.
 */
export function formatCalendarMonthLabel(year: number, month: number): string {
  return new Date(year, month, 1).toLocaleDateString('en-US', {
    month: 'long',
  })
}

/**
 * Returns the default twelve-hour time used by {@link BaseDateRangeField} endpoints.
 */
export function createDefaultDateRangeTime(): TwelveHourTimeParts {
  return createDefaultTwelveHourTime()
}

/**
 * Formats hour input text for a date range endpoint time field.
 */
export function formatDateRangeHourInputValue(time: TwelveHourTimeParts): string {
  return formatDateTimeHourInputValue(time)
}

/**
 * Formats minute input text for a date range endpoint time field.
 */
export function formatDateRangeMinuteInputValue(time: TwelveHourTimeParts): string {
  return formatDateTimeMinuteInputValue(time)
}

/**
 * Builds committed twelve-hour time parts from endpoint input state.
 */
export function buildDateRangeCommittedTime(
  hourText: string,
  minuteText: string,
  baselineTime: TwelveHourTimeParts,
  meridiem: Meridiem,
): TwelveHourTimeParts {
  return {
    hour: normalizeTwelveHourInput(hourText, baselineTime.hour),
    minute: normalizeMinuteInput(minuteText, baselineTime.minute),
    meridiem,
  }
}

/**
 * Formats committed endpoint time values for controlled input state.
 */
export function formatDateRangeCommittedTimeInputs(time: TwelveHourTimeParts): {
  readonly hourText: string
  readonly minuteText: string
  readonly meridiem: Meridiem
} {
  return {
    hourText: formatDateRangeHourInputValue(time),
    minuteText: formatDateRangeMinuteInputValue(time),
    meridiem: time.meridiem,
  }
}

/**
 * Counts inclusive calendar days between two ordered date parts.
 */
export function countInclusiveCalendarDays(
  rangeStart: Pick<DateTimeParts, 'year' | 'month' | 'day'>,
  rangeEnd: Pick<DateTimeParts, 'year' | 'month' | 'day'>,
): number {
  const startDate = new Date(rangeStart.year, rangeStart.month, rangeStart.day)
  const endDate = new Date(rangeEnd.year, rangeEnd.month, rangeEnd.day)
  const dayDifference = Math.round(
    (endDate.getTime() - startDate.getTime()) / 86_400_000,
  )

  return dayDifference + 1
}

export type DateRangeSelectionSummary = {
  readonly text: string
  readonly dayCount: number | null
}

/**
 * Builds the footer summary for the current date range selection.
 */
export function buildDateRangeSelectionSummary(
  startParts: DateTimeParts | null,
  endParts: DateTimeParts | null,
): DateRangeSelectionSummary {
  if (!startParts) {
    return {
      text: 'Select a start and end date on the calendar',
      dayCount: null,
    }
  }

  const startLabel = formatDateRangeEndpointDateTime(startParts)

  if (!endParts) {
    return {
      text: `${startLabel} — select end date`,
      dayCount: null,
    }
  }

  const [rangeStart, rangeEnd] =
    toDateOrdinal(startParts) <= toDateOrdinal(endParts)
      ? [startParts, endParts]
      : [endParts, startParts]
  const endLabel = formatDateRangeEndpointDateTime(rangeEnd)
  const dayCount = countInclusiveCalendarDays(rangeStart, rangeEnd)

  return {
    text: `${formatDateRangeEndpointDateTime(rangeStart)} — ${endLabel} · ${dayCount} day${dayCount === 1 ? '' : 's'}`,
    dayCount,
  }
}

/**
 * Formats endpoint date and time labels for the range summary row.
 */
export function formatDateRangeEndpointDateTime(parts: DateTimeParts): string {
  const dateLabel = new Date(parts.year, parts.month, parts.day).toLocaleDateString(
    'en-US',
    {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    },
  )
  const timeLabel = formatDateTimeSummaryTime(
    toTwelveHourTime(parts.hours, parts.minutes),
  )

  return `${dateLabel} ${timeLabel}`
}

/**
 * Formats endpoint month and year labels for the range details panel.
 */
export function formatDateRangeEndpointMonthYear(
  parts: Pick<DateTimeParts, 'year' | 'month' | 'day'>,
): string {
  return new Date(parts.year, parts.month, parts.day).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  })
}
