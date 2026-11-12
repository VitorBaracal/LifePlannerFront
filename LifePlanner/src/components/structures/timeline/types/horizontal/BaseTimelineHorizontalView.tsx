import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { ReactNode } from 'react'
import { useAppLanguage } from '@/shared/hooks/app/useAppLanguage'
import { formatTimelineDate, sortTimelineRows } from '@/shared/utils/components/structures/timeline/baseTimelineHelpers'

/**
 * Created at: 11/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Horizontal marker timeline. Below a narrow column the steps wrap with the page.
 */

export type BaseTimelineHorizontalViewProps<TRow> = {
  readonly data: readonly TRow[]
  readonly label: string
  readonly getRowId: (row: TRow) => string
  readonly getDate: (row: TRow) => Date | null
  readonly renderRecord: (row: TRow) => ReactNode
  readonly className?: string
}

export function BaseTimelineHorizontalView<TRow>({
  data,
  label,
  getRowId,
  getDate,
  renderRecord,
  className,
}: BaseTimelineHorizontalViewProps<TRow>) {
  const rows = sortTimelineRows(data, getDate, false)
  const language = useAppLanguage()

  return (
    <div className={joinClassNames('base-timeline', 'base-timeline--horizontal', className)} aria-label={label}>
      {rows.map((row) => {
        const date = getDate(row)
        return (
          <div key={getRowId(row)} className="base-timeline__step">
            <span className="base-timeline__dot" aria-hidden="true" />
            <time dateTime={date?.toISOString()}>{formatTimelineDate(date, language)}</time>
            {renderRecord(row)}
          </div>
        )
      })}
    </div>
  )
}
