import type {
  BaseCalendarOccurrence,
  BaseCalendarScale,
} from '@/shared/types/app/components/structures/calendar/BaseCalendarTypes'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Date math for the collection calendar grid.
 */

export const BASE_CALENDAR_HOURS = [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22] as const

/** Height of one 2-hour row in the day/week time grid. */
export const BASE_CALENDAR_HOUR_ROW_REM = 4.75

/** Minutes in a local calendar day. */
export const BASE_CALENDAR_DAY_MINUTES = 24 * 60

export const BASE_CALENDAR_MONTH_EVENT_LIMIT = 3

export type BaseCalendarDayCell = {
  readonly date: Date
  readonly outside: boolean
}

/**
 * Midnight of the given local day.
 */
export function startOfCalendarDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

/**
 * Keeps the day inside the target month when the month or year changes.
 */
export function clampCalendarDayInMonth(year: number, month: number, day: number): Date {
  const lastDay = new Date(year, month + 1, 0).getDate()
  return startOfCalendarDay(new Date(year, month, Math.min(day, lastDay)))
}

/**
 * Adds a number of local days.
 */
export function addCalendarDays(date: Date, days: number): Date {
  const next = new Date(date)
  next.setDate(next.getDate() + days)
  return next
}

/**
 * Monday of the week that contains `date`.
 */
export function startOfCalendarWeek(date: Date): Date {
  const day = startOfCalendarDay(date)
  const weekday = day.getDay()
  const delta = weekday === 0 ? -6 : 1 - weekday
  return addCalendarDays(day, delta)
}

/**
 * Same local calendar day.
 */
export function isSameCalendarDay(left: Date, right: Date): boolean {
  return (
    left.getFullYear() === right.getFullYear() &&
    left.getMonth() === right.getMonth() &&
    left.getDate() === right.getDate()
  )
}

/**
 * `yyyy-mm-dd` key for grouping events.
 */
export function calendarDayKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

/**
 * Six week rows for the month that contains `anchor`, Monday first.
 */
export function buildCalendarMonthCells(anchor: Date): BaseCalendarDayCell[] {
  const start = startOfCalendarWeek(new Date(anchor.getFullYear(), anchor.getMonth(), 1))
  return Array.from({ length: 42 }, (_, index) => {
    const date = addCalendarDays(start, index)
    return { date, outside: date.getMonth() !== anchor.getMonth() }
  })
}

/**
 * Seven days of the week that contains `anchor`.
 */
export function buildCalendarWeekDays(anchor: Date): Date[] {
  const start = startOfCalendarWeek(anchor)
  return Array.from({ length: 7 }, (_, index) => addCalendarDays(start, index))
}

/**
 * Moves the focused day by one day, week, or month.
 */
export function shiftCalendarAnchor(
  anchor: Date,
  scale: BaseCalendarScale,
  direction: -1 | 1,
): Date {
  if (scale === 'day') {
    return addCalendarDays(anchor, direction)
  }
  if (scale === 'week') {
    return addCalendarDays(anchor, direction * 7)
  }
  return new Date(anchor.getFullYear(), anchor.getMonth() + direction, anchor.getDate())
}

/**
 * Short month labels for the month period picker (locale-aware, no trailing dots).
 */
export function buildCalendarMonthShortLabels(locale: string): readonly string[] {
  return Array.from({ length: 12 }, (_, month) =>
    new Date(2020, month, 1).toLocaleDateString(locale, { month: 'short' }).replace(/\./g, ''),
  )
}

/**
 * Narrow weekday labels Monday-first for the day/week period pickers.
 */
export function buildCalendarWeekdayNarrowLabels(locale: string): readonly string[] {
  const monday = new Date(2024, 0, 1)
  return Array.from({ length: 7 }, (_, index) => {
    const day = new Date(monday)
    day.setDate(monday.getDate() + index)
    return day.toLocaleDateString(locale, { weekday: 'narrow' })
  })
}

/**
 * Viewed-period title for the calendar frame header (day, week range, or month).
 */
export function formatCalendarHeading(anchor: Date, scale: BaseCalendarScale, locale: string): string {
  if (scale === 'month') {
    return anchor.toLocaleDateString(locale, { month: 'long', year: 'numeric' })
  }
  if (scale === 'week') {
    const start = startOfCalendarWeek(anchor)
    const end = addCalendarDays(start, 6)
    return `${start.toLocaleDateString(locale, { day: 'numeric', month: 'short' })} – ${end.toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' })}`
  }
  return anchor.toLocaleDateString(locale, {
    month: 'long',
    day: '2-digit',
    year: 'numeric',
  })
}

/**
 * Vertical offset of the current-time line as a fraction of the day/week time-frame height (0–1).
 * Maps minutes from midnight onto the 12 × 2-hour rows.
 */
export function calendarNowLineOffsetRatio(now: Date): number {
  const minutes = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60
  return Math.min(1, Math.max(0, minutes / BASE_CALENDAR_DAY_MINUTES))
}

/**
 * Vertical offset of the current-time line in rem inside the day/week time frame.
 */
export function calendarNowLineOffsetRem(now: Date): number {
  return calendarNowLineOffsetRatio(now) * BASE_CALENDAR_HOURS.length * BASE_CALENDAR_HOUR_ROW_REM
}

/**
 * Compact clock label for the current-time badge (e.g. 3:30).
 */
export function formatCalendarNowBadge(now: Date, locale: string): string {
  return now.toLocaleTimeString(locale, { hour: 'numeric', minute: '2-digit' })
}

/**
 * Rows whose occurrence falls on `day`.
 */
export function filterRowsOnCalendarDay<TRow>(
  data: readonly TRow[],
  day: Date,
  getOccurrence: (row: TRow) => BaseCalendarOccurrence | null,
): TRow[] {
  const key = calendarDayKey(day)
  return data.filter((row) => {
    const occurrence = getOccurrence(row)
    return occurrence != null && calendarDayKey(occurrence.at) === key
  })
}

/**
 * Same clock and all-day flag. A drop on that slot does not report a change.
 */
export function isSameCalendarSlot(
  left: BaseCalendarOccurrence,
  right: BaseCalendarOccurrence,
): boolean {
  return Boolean(left.allDay) === Boolean(right.allDay) && left.at.getTime() === right.at.getTime()
}

/**
 * Month cell: keep the clock, change the day. An all-day event stays all-day.
 */
export function moveCalendarOccurrenceToDay(
  from: BaseCalendarOccurrence,
  day: Date,
): BaseCalendarOccurrence {
  if (from.allDay) {
    return { at: startOfCalendarDay(day), allDay: true }
  }
  return {
    at: new Date(day.getFullYear(), day.getMonth(), day.getDate(), from.at.getHours(), from.at.getMinutes(), 0, 0),
    allDay: false,
  }
}

/**
 * One hour cell on `day`, or `allDay` when a caller still requests that slot.
 */
export function moveCalendarOccurrenceToSlot(
  day: Date,
  slot: 'allDay' | number,
): BaseCalendarOccurrence {
  if (slot === 'allDay') {
    return { at: startOfCalendarDay(day), allDay: true }
  }
  return {
    at: new Date(day.getFullYear(), day.getMonth(), day.getDate(), slot, 0, 0, 0),
    allDay: false,
  }
}

/**
 * Patch the feature can send on the date field. `allDay` travels beside it.
 * Uses local `yyyy-MM-ddTHH:mm:ss` (no timezone), matching the task API.
 */
export function buildCalendarFieldPatch(change: {
  readonly field: string
  readonly to: BaseCalendarOccurrence
}): Record<string, string | boolean> {
  const at = change.to.at
  const month = String(at.getMonth() + 1).padStart(2, '0')
  const day = String(at.getDate()).padStart(2, '0')
  const hours = String(at.getHours()).padStart(2, '0')
  const minutes = String(at.getMinutes()).padStart(2, '0')

  return {
    [change.field]: `${at.getFullYear()}-${month}-${day}T${hours}:${minutes}:00`,
    allDay: Boolean(change.to.allDay),
  }
}
