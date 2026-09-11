/**
 * Created at: 10/09/2026
 * Author: Vitor Guimarães TI
 * Description: Converts between ISO 8601 values and compact datetime picker state.
 */

export type DateTimeParts = {
  readonly year: number
  readonly month: number
  readonly day: number
  readonly hours: number
  readonly minutes: number
}

export type CalendarDayCell = {
  readonly year: number
  readonly month: number
  readonly day: number
  readonly inCurrentMonth: boolean
}

export type Meridiem = 'AM' | 'PM'

export type TwelveHourTimeParts = {
  readonly hour: number
  readonly minute: number
  readonly meridiem: Meridiem
}

/**
 * Converts a datetime-local input value to ISO 8601 when valid.
 */
export function toIsoDateTimeValue(localValue: string): string {
  if (!localValue.trim()) {
    return ''
  }

  const parsedDate = new Date(localValue)

  if (Number.isNaN(parsedDate.getTime())) {
    return localValue.trim()
  }

  return parsedDate.toISOString()
}

/**
 * Converts an ISO 8601 value to datetime-local input format when possible.
 */
export function toDateTimeLocalInputValue(isoValue: string): string {
  if (!isoValue.trim()) {
    return ''
  }

  const parsedDate = new Date(isoValue)

  if (Number.isNaN(parsedDate.getTime())) {
    return isoValue
  }

  const offsetMilliseconds = parsedDate.getTimezoneOffset() * 60_000
  const localDate = new Date(parsedDate.getTime() - offsetMilliseconds)

  return localDate.toISOString().slice(0, 16)
}

/**
 * Parses an ISO 8601 value into local date and time parts.
 */
export function parseIsoToDateTimeParts(isoValue: string): DateTimeParts | null {
  if (!isoValue.trim()) {
    return null
  }

  const parsedDate = new Date(isoValue)

  if (Number.isNaN(parsedDate.getTime())) {
    return null
  }

  return {
    year: parsedDate.getFullYear(),
    month: parsedDate.getMonth(),
    day: parsedDate.getDate(),
    hours: parsedDate.getHours(),
    minutes: parsedDate.getMinutes(),
  }
}

/**
 * Builds an ISO 8601 value from local date and time parts.
 */
export function buildIsoFromDateTimeParts(parts: DateTimeParts): string {
  const localDate = new Date(
    parts.year,
    parts.month,
    parts.day,
    parts.hours,
    parts.minutes,
    0,
    0,
  )

  return localDate.toISOString()
}

/**
 * Formats an ISO 8601 value for the compact field trigger label.
 */
export function formatDateTimeFieldDisplay(isoValue: string): string {
  const parts = parseIsoToDateTimeParts(isoValue)

  if (!parts) {
    return ''
  }

  const localDate = new Date(parts.year, parts.month, parts.day)

  return localDate.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

/**
 * Builds a fixed six-week calendar grid for the requested month.
 */
export function buildCalendarMonthGrid(
  year: number,
  month: number,
): readonly CalendarDayCell[] {
  const firstDayOfMonth = new Date(year, month, 1)
  const gridStart = new Date(year, month, 1 - firstDayOfMonth.getDay())
  const cells: CalendarDayCell[] = []

  for (let index = 0; index < 42; index += 1) {
    const cellDate = new Date(
      gridStart.getFullYear(),
      gridStart.getMonth(),
      gridStart.getDate() + index,
    )

    cells.push({
      year: cellDate.getFullYear(),
      month: cellDate.getMonth(),
      day: cellDate.getDate(),
      inCurrentMonth: cellDate.getMonth() === month,
    })
  }

  return cells
}

/**
 * Returns whether two calendar day cells represent the same local date.
 */
export function isSameCalendarDay(
  left: Pick<DateTimeParts, 'year' | 'month' | 'day'>,
  right: Pick<DateTimeParts, 'year' | 'month' | 'day'>,
): boolean {
  return (
    left.year === right.year &&
    left.month === right.month &&
    left.day === right.day
  )
}

/**
 * Creates a zero-padded two-digit time segment.
 */
export function formatTimeSegment(value: number): string {
  return value.toString().padStart(2, '0')
}

/**
 * Converts 24-hour clock values into 12-hour picker parts.
 */
export function toTwelveHourTime(
  hours24: number,
  minutes: number,
): TwelveHourTimeParts {
  const meridiem: Meridiem = hours24 >= 12 ? 'PM' : 'AM'
  let hour = hours24 % 12

  if (hour === 0) {
    hour = 12
  }

  return {
    hour,
    minute: minutes,
    meridiem,
  }
}

/**
 * Converts 12-hour picker parts into 24-hour clock values.
 */
export function toTwentyFourHourTime(
  time: TwelveHourTimeParts,
): Pick<DateTimeParts, 'hours' | 'minutes'> {
  if (time.meridiem === 'AM') {
    return {
      hours: time.hour === 12 ? 0 : time.hour,
      minutes: time.minute,
    }
  }

  return {
    hours: time.hour === 12 ? 12 : time.hour + 12,
    minutes: time.minute,
  }
}

/**
 * Returns whether a partial 12-hour value can still become a valid hour.
 */
export function isValidTwelveHourPrefix(text: string): boolean {
  if (text.length === 0) {
    return true
  }

  if (!/^\d+$/.test(text) || text.length > 2) {
    return false
  }

  if (text.length === 1) {
    const digit = Number(text)
    return digit >= 1 && digit <= 9
  }

  const value = Number(text)
  return value >= 10 && value <= 12
}

/**
 * Returns whether a partial minute value can still become a valid minute.
 */
export function isValidMinutePrefix(text: string): boolean {
  if (text.length === 0) {
    return true
  }

  if (!/^\d+$/.test(text) || text.length > 2) {
    return false
  }

  if (text.length === 1) {
    return true
  }

  const value = Number(text)
  return value >= 0 && value <= 59
}

/**
 * Normalizes typed 12-hour input into a valid hour value.
 */
export function normalizeTwelveHourInput(text: string, fallback: number): number {
  if (!isValidTwelveHourPrefix(text) || text.length === 0) {
    return fallback
  }

  const parsedHour = Number(text)

  if (parsedHour >= 1 && parsedHour <= 12) {
    return parsedHour
  }

  return fallback
}

/**
 * Normalizes typed minute input into a valid minute value.
 */
/**
 * Formats a selected calendar day for the datetime picker summary row.
 */
export function formatDateTimeSummaryDate(
  parts: Pick<DateTimeParts, 'year' | 'month' | 'day'> | null,
): string {
  if (!parts) {
    return '--/--/----'
  }

  const day = parts.day.toString().padStart(2, '0')
  const month = (parts.month + 1).toString().padStart(2, '0')
  const year = parts.year.toString()

  return `${day}/${month}/${year}`
}

/**
 * Formats 12-hour picker parts for the datetime picker summary row.
 */
export function formatDateTimeSummaryTime(time: TwelveHourTimeParts): string {
  return `${formatTimeSegment(time.hour)}:${formatTimeSegment(time.minute)} ${time.meridiem}`
}

export function normalizeMinuteInput(text: string, fallback: number): number {
  if (!isValidMinutePrefix(text) || text.length === 0) {
    return fallback
  }

  const parsedMinute = Number(text)

  if (parsedMinute >= 0 && parsedMinute <= 59) {
    return parsedMinute
  }

  return fallback
}
