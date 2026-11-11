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

export const BASE_CALENDAR_WEEKDAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const

export const BASE_CALENDAR_HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18] as const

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
 * Short heading for the toolbar.
 */
export function formatCalendarHeading(anchor: Date, scale: BaseCalendarScale): string {
  if (scale === 'month') {
    return anchor.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
  }
  if (scale === 'week') {
    const start = startOfCalendarWeek(anchor)
    const end = addCalendarDays(start, 6)
    return `${start.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })} – ${end.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}`
  }
  return anchor.toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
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
 * All-day band, or one hour cell on `day`.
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
 */
export function buildCalendarFieldPatch(change: {
  readonly field: string
  readonly to: BaseCalendarOccurrence
}): Record<string, string | boolean> {
  return {
    [change.field]: change.to.at.toISOString(),
    allDay: Boolean(change.to.allDay),
  }
}
