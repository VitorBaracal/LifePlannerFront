import type {
  BaseTimelineSpan,
  BaseTimelineType,
} from '@/shared/types/app/components/structures/timeline/BaseTimelineTypes'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Ordering and day grouping for the timeline structure.
 */

export function timelineReadsNewestFirst(type: BaseTimelineType): boolean {
  return type === 'vertical' || type === 'agenda'
}

export function timelineOrderLabel(type: BaseTimelineType): string {
  if (type === 'span') {
    return 'Timeline span, oldest first. Length is duration.'
  }
  if (type === 'horizontal') {
    return 'Horizontal timeline, oldest first'
  }
  if (type === 'agenda') {
    return 'Agenda, newest first'
  }
  return 'Vertical timeline, newest first'
}

export function compareTimelineDates(left: Date, right: Date, newestFirst: boolean): number {
  const delta = left.getTime() - right.getTime()
  return newestFirst ? -delta : delta
}

export function startOfTimelineDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

export function addTimelineDays(date: Date, days: number): Date {
  const next = new Date(date)
  next.setDate(next.getDate() + days)
  return next
}

export function timelineDayKey(date: Date): string {
  return startOfTimelineDay(date).toISOString()
}

export function resolveTimelineSpanEnd(span: BaseTimelineSpan): Date {
  return span.end ?? span.start
}

export type BaseTimelineAgendaGroup<TRow> = {
  readonly day: Date
  readonly rows: readonly TRow[]
}

/**
 * Days from the newest to the oldest marker, including empty days in between.
 */
export function buildTimelineAgendaGroups<TRow>(
  data: readonly TRow[],
  getDate: (row: TRow) => Date | null,
): BaseTimelineAgendaGroup<TRow>[] {
  const dated = data.flatMap((row) => {
    const date = getDate(row)
    return date ? [{ row, date }] : []
  })
  if (dated.length === 0) {
    return []
  }

  const times = dated.map((entry) => startOfTimelineDay(entry.date).getTime())
  const newest = new Date(Math.max(...times))
  const oldest = new Date(Math.min(...times))
  const groups: BaseTimelineAgendaGroup<TRow>[] = []

  for (let day = newest; day.getTime() >= oldest.getTime(); day = addTimelineDays(day, -1)) {
    const key = timelineDayKey(day)
    groups.push({
      day: new Date(day),
      rows: dated
        .filter((entry) => timelineDayKey(entry.date) === key)
        .map((entry) => entry.row),
    })
  }

  return groups
}

export function sortTimelineRows<TRow>(
  data: readonly TRow[],
  getDate: (row: TRow) => Date | null,
  newestFirst: boolean,
): TRow[] {
  return data
    .flatMap((row) => {
      const date = getDate(row)
      return date ? [{ row, date }] : []
    })
    .sort((left, right) => compareTimelineDates(left.date, right.date, newestFirst))
    .map((entry) => entry.row)
}

/**
 * Inclusive day columns from the earliest start to the latest end.
 */
export function buildTimelineSpanDays<TRow>(
  data: readonly TRow[],
  getSpan: (row: TRow) => BaseTimelineSpan | null,
): Date[] {
  const spans = data.flatMap((row) => {
    const span = getSpan(row)
    return span ? [span] : []
  })
  if (spans.length === 0) {
    return []
  }

  const start = startOfTimelineDay(
    new Date(Math.min(...spans.map((span) => span.start.getTime()))),
  )
  const end = startOfTimelineDay(
    new Date(Math.max(...spans.map((span) => resolveTimelineSpanEnd(span).getTime()))),
  )
  const days: Date[] = []
  for (let day = start; day.getTime() <= end.getTime(); day = addTimelineDays(day, 1)) {
    days.push(new Date(day))
  }
  return days
}

/**
 * 1-based grid column span for a bar inside `days`.
 */
export function timelineSpanGridColumn(span: BaseTimelineSpan, days: readonly Date[]): string {
  const keys = days.map((day) => timelineDayKey(day))
  const startIndex = Math.max(0, keys.indexOf(timelineDayKey(span.start)))
  const endIndex = Math.max(startIndex, keys.indexOf(timelineDayKey(resolveTimelineSpanEnd(span))))
  return `${startIndex + 1} / ${endIndex + 2}`
}

/**
 * Short day label for a marker. An empty date stays blank.
 */
export function formatTimelineDate(date: Date | null, locale: string): string {
  if (!date) {
    return ''
  }
  return date.toLocaleDateString(locale, { day: '2-digit', month: '2-digit' })
}
