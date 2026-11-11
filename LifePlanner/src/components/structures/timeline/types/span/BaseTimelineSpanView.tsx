import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { ReactNode } from 'react'
import type { BaseTimelineSpan } from '@/shared/types/app/components/structures/timeline/BaseTimelineTypes'
import {
  buildTimelineSpanDays,
  timelineSpanGridColumn,
} from '@/shared/utils/components/structures/timeline/baseTimelineHelpers'

/**
 * Created at: 11/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Duration timeline. Bar length is the interval between start and end.
 */

export type BaseTimelineSpanViewProps<TRow> = {
  readonly data: readonly TRow[]
  readonly label: string
  readonly getRowId: (row: TRow) => string
  readonly getSpan: (row: TRow) => BaseTimelineSpan | null
  readonly renderRecord: (row: TRow) => ReactNode
  readonly className?: string
}

export function BaseTimelineSpanView<TRow>({
  data,
  label,
  getRowId,
  getSpan,
  renderRecord,
  className,
}: BaseTimelineSpanViewProps<TRow>) {
  const days = buildTimelineSpanDays(data, getSpan)
  const rows = data.flatMap((row) => {
    const span = getSpan(row)
    return span ? [{ row, span }] : []
  })
  const columns = `repeat(${Math.max(days.length, 1)}, minmax(2rem, 1fr))`

  return (
    <div className={joinClassNames('base-timeline', 'base-timeline--span', className)} aria-label={label}>
      <div className="base-timeline__scale" style={{ gridTemplateColumns: columns }}>
        {days.map((day) => (
          <span key={day.toISOString()}>{day.getDate()}</span>
        ))}
      </div>
      {rows.map(({ row, span }) => (
        <div key={getRowId(row)} className="base-timeline__span-row">
          <div className="base-timeline__span-label">{renderRecord(row)}</div>
          <div className="base-timeline__span-track" style={{ gridTemplateColumns: columns }}>
            <span className="base-timeline__bar" style={{ gridColumn: timelineSpanGridColumn(span, days) }} />
          </div>
        </div>
      ))}
    </div>
  )
}
