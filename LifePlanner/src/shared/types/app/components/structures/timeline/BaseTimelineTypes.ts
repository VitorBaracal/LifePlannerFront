import type { ReactNode } from 'react'
import type { BaseMenuEntry } from '@/shared/types/app/components/core/menu/BaseMenuTypes'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Props for the timeline structure ({@link BaseTimeline}). The feature owns each item.
 */

/** `span` is the duration band: bar length is the interval. */
export type BaseTimelineType = 'vertical' | 'horizontal' | 'agenda' | 'span'

export type BaseTimelineSpan = {
  readonly start: Date
  readonly end?: Date
}

export type BaseTimelineItemContext<TRow> = {
  readonly row: TRow
  readonly rowId: string
  readonly field?: string
}

export type BaseTimelineProps<TRow> = {
  readonly 'aria-label'?: string
  readonly type?: BaseTimelineType
  readonly dateField?: string
  readonly data: readonly TRow[]
  readonly renderItem: (context: BaseTimelineItemContext<TRow>) => ReactNode
  readonly itemActions?: (context: BaseTimelineItemContext<TRow>) => readonly BaseMenuEntry[]
  readonly emptyMessage?: string
  readonly getRowId: (row: TRow) => string
  readonly getDate?: (row: TRow) => Date | null
  readonly getSpan?: (row: TRow) => BaseTimelineSpan | null
  readonly onTypeChange?: (type: BaseTimelineType) => void
  readonly onItemActivate?: (context: BaseTimelineItemContext<TRow>) => void
  readonly className?: string
}
