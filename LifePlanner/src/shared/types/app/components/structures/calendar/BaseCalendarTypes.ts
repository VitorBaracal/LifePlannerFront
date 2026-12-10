import type { ReactNode } from 'react'
import type { BaseMenuEntry } from '@/shared/types/app/components/core/menu/BaseMenuTypes'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Props for the collection calendar structure ({@link BaseCalendar}).
 */

export type BaseCalendarScale = 'day' | 'week' | 'month'

export type BaseCalendarOccurrence = {
  readonly at: Date
  /** Without a clock time the event sits in the all-day band. */
  readonly allDay?: boolean
}

export type BaseCalendarMoveSource = 'drag' | 'menu'

export type BaseCalendarEventContext<TRow> = {
  readonly row: TRow
  readonly rowId: string
  readonly field?: string
}

/** One occurrence change. The feature persists it; the grid does not call the API. */
export type BaseCalendarOccurrenceChange<TRow> = {
  readonly row: TRow
  readonly rowId: string
  readonly field: string
  readonly from: BaseCalendarOccurrence
  readonly to: BaseCalendarOccurrence
  readonly source: BaseCalendarMoveSource
}

export type BaseCalendarDropSlot = 'day' | 'allDay' | number

export type BaseCalendarProps<TRow> = {
  readonly 'aria-label'?: string
  readonly field?: string
  readonly scale?: BaseCalendarScale
  readonly anchor?: Date
  readonly data: readonly TRow[]
  readonly renderEvent: (context: BaseCalendarEventContext<TRow>) => ReactNode
  readonly eventActions?: (context: BaseCalendarEventContext<TRow>) => readonly BaseMenuEntry[]
  readonly getDaySummary?: (day: Date, rows: readonly TRow[]) => ReactNode
  readonly getRowId: (row: TRow) => string
  readonly getOccurrence: (row: TRow) => BaseCalendarOccurrence | null
  readonly onScaleChange?: (scale: BaseCalendarScale) => void
  readonly onAnchorChange?: (anchor: Date) => void
  readonly onMove?: (change: BaseCalendarOccurrenceChange<TRow>) => void
  /** Optional left slot on the chrome row (e.g. applied filters). Shrinks before wrapping. */
  readonly toolbarLeading?: ReactNode
  readonly onActivate?: (context: BaseCalendarEventContext<TRow>) => void
  readonly className?: string
}
