/**
 * Created at: 10/09/2026
 * Author: Vitor Guimarães TI
 * Description: Converts between ISO 8601 values and compact datetime picker state.
 */

import type { BaseDateTimeFieldSize } from '@/shared/types/app/components/core/inputs/BaseDateTimeFieldTypes'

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

const DEFAULT_DATE_TIME_HOUR = 9
const DEFAULT_DATE_TIME_MINUTE = 0

const API_LOCAL_TIMESTAMP =
  /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?(?:\.\d+)?$/

function padDateTimePart(value: number): string {
  return String(value).padStart(2, '0')
}

/**
 * Local timestamp accepted by the API: `yyyy-MM-ddTHH:mm:ss`, without a timezone.
 */
export function formatApiDateTime(parts: Pick<DateTimeParts, 'year' | 'month' | 'day' | 'hours' | 'minutes'>): string {
  return `${parts.year}-${padDateTimePart(parts.month + 1)}-${padDateTimePart(parts.day)}T${padDateTimePart(parts.hours)}:${padDateTimePart(parts.minutes)}:00`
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

  return formatApiDateTime({
    year: parsedDate.getFullYear(),
    month: parsedDate.getMonth(),
    day: parsedDate.getDate(),
    hours: parsedDate.getHours(),
    minutes: parsedDate.getMinutes(),
  })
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
  const trimmed = isoValue.trim()

  if (!trimmed) {
    return null
  }

  const localMatch = API_LOCAL_TIMESTAMP.exec(trimmed)

  if (localMatch) {
    return {
      year: Number(localMatch[1]),
      month: Number(localMatch[2]) - 1,
      day: Number(localMatch[3]),
      hours: Number(localMatch[4]),
      minutes: Number(localMatch[5]),
    }
  }

  const parsedDate = new Date(trimmed)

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
  return formatApiDateTime(parts)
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
 * Returns the calendar month immediately after the requested month.
 */
export function addCalendarMonth(
  year: number,
  month: number,
): Pick<DateTimeParts, 'year' | 'month'> {
  if (month === 11) {
    return { year: year + 1, month: 0 }
  }

  return { year, month: month + 1 }
}

/**
 * Returns the calendar month immediately before the requested month.
 */
export function subtractCalendarMonth(
  year: number,
  month: number,
): Pick<DateTimeParts, 'year' | 'month'> {
  if (month === 0) {
    return { year: year - 1, month: 11 }
  }

  return { year, month: month - 1 }
}

/**
 * Formats a calendar month and year label for picker headers.
 */
export function formatCalendarMonthYearLabel(year: number, month: number): string {
  return new Date(year, month, 1).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  })
}

/**
 * Returns the default twelve-hour time used by {@link BaseDateTimeField}.
 */
export function createDefaultTwelveHourTime(): TwelveHourTimeParts {
  return toTwelveHourTime(DEFAULT_DATE_TIME_HOUR, DEFAULT_DATE_TIME_MINUTE)
}

/**
 * Formats hour input text for a datetime picker time field.
 */
export function formatDateTimeHourInputValue(time: TwelveHourTimeParts): string {
  return time.hour.toString()
}

/**
 * Formats minute input text for a datetime picker time field.
 */
export function formatDateTimeMinuteInputValue(time: TwelveHourTimeParts): string {
  return formatTimeSegment(time.minute)
}

/**
 * Merges selected datetime parts with a partial patch and optional fallback day.
 */
export function resolveDateTimeNextParts(
  selectedParts: DateTimeParts | null,
  patch: Partial<DateTimeParts>,
  fallbackDay?: CalendarDayCell,
): DateTimeParts {
  if (selectedParts) {
    return { ...selectedParts, ...patch }
  }

  const today = new Date()

  return {
    year: fallbackDay?.year ?? today.getFullYear(),
    month: fallbackDay?.month ?? today.getMonth(),
    day: fallbackDay?.day ?? today.getDate(),
    hours: DEFAULT_DATE_TIME_HOUR,
    minutes: DEFAULT_DATE_TIME_MINUTE,
    ...patch,
  }
}

/**
 * Builds preview twelve-hour time parts from current typed input values.
 */
export function buildDateTimePreviewTime(
  hourText: string,
  minuteText: string,
  timeDraft: TwelveHourTimeParts,
): TwelveHourTimeParts {
  const hour = normalizeTwelveHourInput(hourText, timeDraft.hour)
  const minute = normalizeMinuteInput(minuteText, timeDraft.minute)

  return {
    ...timeDraft,
    hour,
    minute,
  }
}

/**
 * Normalizes typed hour and minute input into committed picker draft values.
 */
export function commitDateTimeInputDraft(
  hourText: string,
  minuteText: string,
  timeDraft: TwelveHourTimeParts,
): {
  readonly nextDraft: TwelveHourTimeParts
  readonly hourText: string
  readonly minuteText: string
} {
  const hour = normalizeTwelveHourInput(hourText, timeDraft.hour)
  const minute = normalizeMinuteInput(minuteText, timeDraft.minute)
  const nextDraft = { ...timeDraft, hour, minute }

  return {
    nextDraft,
    hourText: formatDateTimeHourInputValue(nextDraft),
    minuteText: formatDateTimeMinuteInputValue(nextDraft),
  }
}

/**
 * Parses typed numeric time segment input when the prefix remains valid.
 */
export function parseNumericTimeSegmentInput(
  rawValue: string,
  isValidPrefix: (text: string) => boolean,
): string | null {
  const digitsOnly = rawValue.replace(/\D/g, '').slice(0, 2)

  if (!isValidPrefix(digitsOnly)) {
    return null
  }

  return digitsOnly
}

/**
 * Normalizes hour input after blur into a valid hour and display text.
 */
export function normalizeDateTimeHourBlur(
  hourText: string,
  fallbackHour: number,
): { readonly hour: number; readonly hourText: string } {
  const hour = normalizeTwelveHourInput(hourText, fallbackHour)

  return {
    hour,
    hourText: hour.toString(),
  }
}

/**
 * Normalizes minute input after blur into a valid minute and display text.
 */
export function normalizeDateTimeMinuteBlur(
  minuteText: string,
  fallbackMinute: number,
): { readonly minute: number; readonly minuteText: string } {
  const minute = normalizeMinuteInput(minuteText, fallbackMinute)

  return {
    minute,
    minuteText: formatTimeSegment(minute),
  }
}

/**
 * Toggles twelve-hour meridiem between AM and PM.
 */
export function toggleMeridiem(meridiem: Meridiem): Meridiem {
  return meridiem === 'AM' ? 'PM' : 'AM'
}

/**
 * Resolves baseline date and time parts when opening the datetime picker panel.
 */
export function resolveDateTimeOpenBaseline(isoValue: string): {
  readonly parts: DateTimeParts
  readonly time: TwelveHourTimeParts
} {
  const parts = parseIsoToDateTimeParts(isoValue) ?? {
    year: new Date().getFullYear(),
    month: new Date().getMonth(),
    day: new Date().getDate(),
    hours: DEFAULT_DATE_TIME_HOUR,
    minutes: DEFAULT_DATE_TIME_MINUTE,
  }
  const time = toTwelveHourTime(parts.hours, parts.minutes)

  return { parts, time }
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

const BASE_DATE_TIME_FIELD_SIZE_CLASS: Record<BaseDateTimeFieldSize, string> = {
  sm: 'base-datetime-field--sm',
  md: 'base-datetime-field--md',
  lg: 'base-datetime-field--lg',
}

const BASE_DATE_TIME_FIELD_ICON_SIZE: Record<BaseDateTimeFieldSize, number> = {
  sm: 14,
  md: 16,
  lg: 18,
}

/**
 * Resolves the root size modifier class for {@link BaseDateTimeField}.
 */
export function resolveDateTimeFieldSizeClass(size: BaseDateTimeFieldSize): string {
  return BASE_DATE_TIME_FIELD_SIZE_CLASS[size]
}

/**
 * Resolves the calendar trigger icon size for a field size token.
 */
export function resolveDateTimeFieldIconSize(size: BaseDateTimeFieldSize): number {
  return BASE_DATE_TIME_FIELD_ICON_SIZE[size]
}

/**
 * Builds the stable hint element id from a field `useId` base.
 */
export function buildDateTimeFieldHintId(fieldId: string): string {
  return `${fieldId}-hint`
}

/**
 * Builds the stable error element id from a field `useId` base.
 */
export function buildDateTimeFieldErrorId(fieldId: string): string {
  return `${fieldId}-error`
}

export type ResolveDateTimeFieldDescribedByOptions = {
  readonly errorId: string
  readonly hintId: string
  readonly hasError: boolean
  readonly hasHint: boolean
}

/**
 * Resolves `aria-describedby` for the trigger: error replaces hint when present.
 */
export function resolveDateTimeFieldDescribedBy({
  errorId,
  hintId,
  hasError,
  hasHint,
}: ResolveDateTimeFieldDescribedByOptions): string | undefined {
  if (hasError) {
    return errorId
  }

  if (hasHint) {
    return hintId
  }

  return undefined
}

/**
 * Returns whether a calendar day cell is local today.
 */
export function isCalendarDayToday(
  day: Pick<CalendarDayCell, 'year' | 'month' | 'day'>,
): boolean {
  const today = new Date()

  return isSameCalendarDay(day, {
    year: today.getFullYear(),
    month: today.getMonth(),
    day: today.getDate(),
  })
}

export type DateTimePanelBox = {
  readonly top: number
  readonly left: number
  readonly width: number
}

/**
 * Places the datetime panel over the page, beside the trigger, without growing the parent.
 */
export function resolveDateTimePanelBox(
  trigger: Pick<DOMRect, 'top' | 'bottom' | 'left' | 'width'>,
  panelHeight: number,
  viewportWidth: number,
  viewportHeight: number,
): DateTimePanelBox {
  const margin = 8
  const gap = 6
  const width = Math.max(trigger.width, 264)
  const maxLeft = Math.max(margin, viewportWidth - width - margin)
  const left = Math.min(Math.max(trigger.left, margin), maxLeft)
  const spaceBelow = viewportHeight - trigger.bottom
  const spaceAbove = trigger.top
  const openAbove = spaceBelow < panelHeight + gap && spaceAbove > spaceBelow
  const top = openAbove
    ? Math.max(margin, trigger.top - gap - panelHeight)
    : Math.min(trigger.bottom + gap, Math.max(margin, viewportHeight - panelHeight - margin))

  return { top, left, width }
}
