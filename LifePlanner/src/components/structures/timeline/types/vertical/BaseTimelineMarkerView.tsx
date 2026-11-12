import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { ReactNode } from 'react'
import { useAppLanguage } from '@/shared/hooks/app/useAppLanguage'
import { formatTimelineDate, sortTimelineRows } from '@/shared/utils/components/structures/timeline/baseTimelineHelpers'

/**
 * Created at: 11/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Vertical marker timeline. Distance is not duration.
 */

export type BaseTimelineMarkerViewProps<TRow> = {
  readonly data: readonly TRow[]
  readonly label: string
  readonly getRowId: (row: TRow) => string
  readonly getDate: (row: TRow) => Date | null
  readonly renderRecord: (row: TRow) => ReactNode
  readonly className?: string
}

export function BaseTimelineMarkerView<TRow>({
  data,
  label,
  getRowId,
  getDate,
  renderRecord,
  className,
}: BaseTimelineMarkerViewProps<TRow>) {
  const rows = sortTimelineRows(data, getDate, true)
  const language = useAppLanguage()

  return (
    <ol className={joinClassNames('base-timeline', className)} aria-label={label}>
      {rows.map((row) => {
        const date = getDate(row)
        return (
          <li key={getRowId(row)} className="base-timeline__item">
            <time dateTime={date?.toISOString()}>{formatTimelineDate(date, language)}</time>
            <span className="base-timeline__rail" aria-hidden="true">
              <span className="base-timeline__dot" />
            </span>
            <div className="base-timeline__body">{renderRecord(row)}</div>
          </li>
        )
      })}
    </ol>
  )
}
