import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { ReactNode } from 'react'
import { BaseTimelineEmpty } from '@/components/structures/timeline/states/BaseTimelineEmpty'
import { buildTimelineAgendaGroups } from '@/shared/utils/components/structures/timeline/baseTimelineHelpers'

/**
 * Created at: 11/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Agenda timeline grouped by day. An empty day stays visible.
 */

export type BaseTimelineAgendaViewProps<TRow> = {
  readonly data: readonly TRow[]
  readonly label: string
  readonly getRowId: (row: TRow) => string
  readonly getDate: (row: TRow) => Date | null
  readonly renderRecord: (row: TRow) => ReactNode
  readonly className?: string
}

export function BaseTimelineAgendaView<TRow>({
  data,
  label,
  getRowId,
  getDate,
  renderRecord,
  className,
}: BaseTimelineAgendaViewProps<TRow>) {
  const groups = buildTimelineAgendaGroups(data, getDate)

  return (
    <div className={joinClassNames('base-timeline', 'base-timeline--agenda', className)} aria-label={label}>
      {groups.map((group) => (
        <section key={group.day.toISOString()} className="base-timeline__day">
          <h3 className="base-timeline__day-label">
            {group.day.toLocaleDateString('en-GB', {
              day: '2-digit',
              month: '2-digit',
              weekday: 'long',
            })}
          </h3>
          {group.rows.length === 0 ? (
            <BaseTimelineEmpty message="Nothing on this day." />
          ) : (
            group.rows.map((row) => (
              <div key={getRowId(row)} className="base-timeline__agenda-row">
                {renderRecord(row)}
              </div>
            ))
          )}
        </section>
      ))}
    </div>
  )
}
