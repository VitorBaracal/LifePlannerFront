import type { ReactNode } from 'react'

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

export type BaseCalendarProps<TRow> = {
  readonly data: readonly TRow[]
  readonly getRowId: (row: TRow) => string
  readonly getOccurrence: (row: TRow) => BaseCalendarOccurrence | null
  readonly renderEvent: (args: { row: TRow; rowId: string }) => ReactNode
  readonly scale?: BaseCalendarScale
  readonly onScaleChange?: (scale: BaseCalendarScale) => void
  readonly anchor?: Date
  readonly onAnchorChange?: (anchor: Date) => void
  readonly className?: string
  readonly 'aria-label'?: string
}
