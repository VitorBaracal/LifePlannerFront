import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { BaseTimelineProps, BaseTimelineType } from '@/shared/types/app/components/structures/timeline/BaseTimelineTypes'
import {
  buildTimelineAgendaGroups,
  buildTimelineSpanDays,
  sortTimelineRows,
  timelineOrderLabel,
  timelineReadsNewestFirst,
  timelineSpanGridColumn,
} from '@/shared/utils/components/structures/timeline/baseTimelineHelpers'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Records in sequence. Marker types do not encode duration; span does.
 */

/**
 * Renders one timeline type. Standalone, or as the DataView `timeline` body.
 * DataView must not paginate this structure.
 */
export function BaseTimeline<TRow>({
  data,
  getRowId,
  renderItem,
  type = 'vertical',
  getDate,
  getSpan,
  className,
}: BaseTimelineProps<TRow>) {
  const label = timelineOrderLabel(type)

  if (type === 'span') {
    if (!getSpan) {
      throw new Error('BaseTimeline requires getSpan when type is "span".')
    }
    return (
      <BaseTimelineSpanView
        data={data}
        getRowId={getRowId}
        renderItem={renderItem}
        getSpan={getSpan}
        className={className}
        label={label}
      />
    )
  }

  if (!getDate) {
    throw new Error(`BaseTimeline requires getDate when type is "${type}".`)
  }

  if (type === 'agenda') {
    return (
      <BaseTimelineAgendaView
        data={data}
        getRowId={getRowId}
        renderItem={renderItem}
        getDate={getDate}
        className={className}
        label={label}
      />
    )
  }

  return (
    <BaseTimelineMarkerView
      data={data}
      getRowId={getRowId}
      renderItem={renderItem}
      getDate={getDate}
      type={type}
      className={className}
      label={label}
    />
  )
}

type MarkerProps<TRow> = Required<Pick<BaseTimelineProps<TRow>, 'getDate'>> &
  Pick<BaseTimelineProps<TRow>, 'data' | 'getRowId' | 'renderItem' | 'className'> & {
    readonly label: string
    readonly type: Extract<BaseTimelineType, 'vertical' | 'horizontal'>
  }

function BaseTimelineMarkerView<TRow>({
  data,
  getRowId,
  renderItem,
  getDate,
  type,
  className,
  label,
}: MarkerProps<TRow>) {
  const rows = sortTimelineRows(data, getDate, timelineReadsNewestFirst(type))

  if (type === 'horizontal') {
    return (
      <div
        className={joinClassNames('base-timeline', 'base-timeline--horizontal', className)}
        aria-label={label}
      >
        {rows.map((row) => {
          const rowId = getRowId(row)
          const date = getDate(row)
          return (
            <div key={rowId} className="base-timeline__step">
              <span className="base-timeline__dot" aria-hidden="true" />
              <time dateTime={date?.toISOString()}>{formatTimelineDate(date)}</time>
              {renderItem({ row, rowId })}
            </div>
          )
        })}
      </div>
    )
  }

  return (
    <ol className={joinClassNames('base-timeline', className)} aria-label={label}>
      {rows.map((row) => {
        const rowId = getRowId(row)
        const date = getDate(row)
        return (
          <li key={rowId} className="base-timeline__item">
            <time dateTime={date?.toISOString()}>{formatTimelineDate(date)}</time>
            <span className="base-timeline__rail" aria-hidden="true">
              <span className="base-timeline__dot" />
            </span>
            <div className="base-timeline__body">{renderItem({ row, rowId })}</div>
          </li>
        )
      })}
    </ol>
  )
}

function BaseTimelineAgendaView<TRow>({
  data,
  getRowId,
  renderItem,
  getDate,
  className,
  label,
}: Required<Pick<BaseTimelineProps<TRow>, 'getDate'>> &
  Pick<BaseTimelineProps<TRow>, 'data' | 'getRowId' | 'renderItem' | 'className'> & {
    readonly label: string
  }) {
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
            <p className="base-timeline__empty">Nothing on this day.</p>
          ) : (
            group.rows.map((row) => {
              const rowId = getRowId(row)
              return (
                <div key={rowId} className="base-timeline__agenda-row">
                  {renderItem({ row, rowId })}
                </div>
              )
            })
          )}
        </section>
      ))}
    </div>
  )
}

function BaseTimelineSpanView<TRow>({
  data,
  getRowId,
  renderItem,
  getSpan,
  className,
  label,
}: Required<Pick<BaseTimelineProps<TRow>, 'getSpan'>> &
  Pick<BaseTimelineProps<TRow>, 'data' | 'getRowId' | 'renderItem' | 'className'> & {
    readonly label: string
  }) {
  const days = buildTimelineSpanDays(data, getSpan)
  const rows = data.flatMap((row) => {
    const span = getSpan(row)
    return span ? [{ row, span }] : []
  })

  return (
    <div className={joinClassNames('base-timeline', 'base-timeline--span', className)} aria-label={label}>
      <div
        className="base-timeline__scale"
        style={{ gridTemplateColumns: `repeat(${Math.max(days.length, 1)}, minmax(2rem, 1fr))` }}
      >
        {days.map((day) => (
          <span key={day.toISOString()}>{day.getDate()}</span>
        ))}
      </div>
      {rows.map(({ row, span }) => {
        const rowId = getRowId(row)
        return (
          <div key={rowId} className="base-timeline__span-row">
            <div className="base-timeline__span-label">{renderItem({ row, rowId })}</div>
            <div
              className="base-timeline__span-track"
              style={{ gridTemplateColumns: `repeat(${Math.max(days.length, 1)}, minmax(2rem, 1fr))` }}
            >
              <span className="base-timeline__bar" style={{ gridColumn: timelineSpanGridColumn(span, days) }} />
            </div>
          </div>
        )
      })}
    </div>
  )
}

function formatTimelineDate(date: Date | null): string {
  if (!date) {
    return ''
  }
  return date.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit' })
}
