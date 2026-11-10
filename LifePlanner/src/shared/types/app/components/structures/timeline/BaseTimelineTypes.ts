import type { ReactNode } from 'react'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Props for the timeline structure ({@link BaseTimeline}).
 */

/** `span` is the duration band: bar length is the interval. */
export type BaseTimelineType = 'vertical' | 'horizontal' | 'agenda' | 'span'

export type BaseTimelineSpan = {
  readonly start: Date
  readonly end?: Date
}

export type BaseTimelineProps<TRow> = {
  readonly data: readonly TRow[]
  readonly getRowId: (row: TRow) => string
  readonly renderItem: (args: { row: TRow; rowId: string }) => ReactNode
  readonly type?: BaseTimelineType
  /** Positions a marker. Required for vertical, horizontal, and agenda. */
  readonly getDate?: (row: TRow) => Date | null
  /** Positions a duration bar. Required for `span`. Missing end is one day. */
  readonly getSpan?: (row: TRow) => BaseTimelineSpan | null
  readonly className?: string
}
