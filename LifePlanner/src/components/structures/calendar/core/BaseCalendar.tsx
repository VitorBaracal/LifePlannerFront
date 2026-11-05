import { useState } from 'react'
import { BaseButton } from '@/components/core/buttons/BaseButton'
import { ToggleGroup } from '@/components/core/controls/ToggleGroup'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type {
  BaseCalendarProps,
  BaseCalendarScale,
} from '@/shared/types/app/components/structures/calendar/BaseCalendarTypes'
import {
  BASE_CALENDAR_HOURS,
  BASE_CALENDAR_MONTH_EVENT_LIMIT,
  BASE_CALENDAR_WEEKDAY_LABELS,
  buildCalendarMonthCells,
  buildCalendarWeekDays,
  filterRowsOnCalendarDay,
  formatCalendarHeading,
  isSameCalendarDay,
  shiftCalendarAnchor,
  startOfCalendarDay,
} from '@/shared/utils/components/structures/calendar/baseCalendarHelpers'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Day, week, and month grid for a collection. Not a form date picker.
 */

const SCALE_OPTIONS = [
  { id: 'day' as const, label: 'Day' },
  { id: 'week' as const, label: 'Week' },
  { id: 'month' as const, label: 'Month' },
]

/**
 * Renders the collection on a time grid. Scale and focus stay inside this structure.
 * DataView must not paginate it.
 */
export function BaseCalendar<TRow>({
  data,
  getRowId,
  getOccurrence,
  renderEvent,
  scale,
  onScaleChange,
  anchor,
  onAnchorChange,
  className,
  'aria-label': ariaLabel = 'Calendar',
}: BaseCalendarProps<TRow>) {
  const [internalScale, setInternalScale] = useState<BaseCalendarScale>('month')
  const [internalAnchor, setInternalAnchor] = useState(() => startOfCalendarDay(new Date()))
  const activeScale = scale ?? internalScale
  const activeAnchor = anchor ?? internalAnchor
  const today = startOfCalendarDay(new Date())

  const setScale = (next: BaseCalendarScale) => {
    onScaleChange?.(next)
    if (scale == null) {
      setInternalScale(next)
    }
  }

  const setAnchor = (next: Date) => {
    onAnchorChange?.(next)
    if (anchor == null) {
      setInternalAnchor(next)
    }
  }

  return (
    <div className={joinClassNames('base-calendar', className)}>
      <div className="base-calendar__toolbar">
        <strong>{formatCalendarHeading(activeAnchor, activeScale)}</strong>
        <div className="base-calendar__nav">
          <BaseButton type="button" variant="ghost" size="sm" onClick={() => setAnchor(shiftCalendarAnchor(activeAnchor, activeScale, -1))}>
            Previous
          </BaseButton>
          <BaseButton type="button" variant="ghost" size="sm" onClick={() => setAnchor(startOfCalendarDay(new Date()))}>
            Today
          </BaseButton>
          <BaseButton type="button" variant="ghost" size="sm" onClick={() => setAnchor(shiftCalendarAnchor(activeAnchor, activeScale, 1))}>
            Next
          </BaseButton>
        </div>
        <ToggleGroup
          options={SCALE_OPTIONS}
          value={activeScale}
          onChange={setScale}
          aria-label="Calendar scale"
        />
      </div>
      {activeScale === 'month' ? (
        <MonthGrid
          anchor={activeAnchor}
          today={today}
          data={data}
          getRowId={getRowId}
          getOccurrence={getOccurrence}
          renderEvent={renderEvent}
          ariaLabel={ariaLabel}
        />
      ) : (
        <TimeGrid
          days={activeScale === 'day' ? [startOfCalendarDay(activeAnchor)] : buildCalendarWeekDays(activeAnchor)}
          today={today}
          data={data}
          getRowId={getRowId}
          getOccurrence={getOccurrence}
          renderEvent={renderEvent}
          ariaLabel={ariaLabel}
        />
      )}
    </div>
  )
}

type GridProps<TRow> = Pick<
  BaseCalendarProps<TRow>,
  'data' | 'getRowId' | 'getOccurrence' | 'renderEvent'
> & {
  readonly today: Date
  readonly ariaLabel: string
}

function MonthGrid<TRow>({
  anchor,
  today,
  data,
  getRowId,
  getOccurrence,
  renderEvent,
  ariaLabel,
}: GridProps<TRow> & { readonly anchor: Date }) {
  const cells = buildCalendarMonthCells(anchor)

  return (
    <div className="base-calendar__month" role="grid" aria-label={ariaLabel}>
      {BASE_CALENDAR_WEEKDAY_LABELS.map((label) => (
        <div key={label} className="base-calendar__dow" role="columnheader">
          {label}
        </div>
      ))}
      {cells.map((cell) => {
        const rows = filterRowsOnCalendarDay(data, cell.date, getOccurrence)
        const visible = rows.slice(0, BASE_CALENDAR_MONTH_EVENT_LIMIT)
        const hidden = rows.length - visible.length

        return (
          <div
            key={cell.date.toISOString()}
            className={joinClassNames(
              'base-calendar__day',
              cell.outside && 'base-calendar__day--outside',
              isSameCalendarDay(cell.date, today) && 'base-calendar__day--today',
            )}
            role="gridcell"
          >
            <span className="base-calendar__day-number">{cell.date.getDate()}</span>
            {visible.map((row) => (
              <div key={getRowId(row)} className="base-calendar__event">
                {renderEvent({ row, rowId: getRowId(row) })}
              </div>
            ))}
            {hidden > 0 ? <span className="base-calendar__more">+{hidden}</span> : null}
          </div>
        )
      })}
    </div>
  )
}

function TimeGrid<TRow>({
  days,
  today,
  data,
  getRowId,
  getOccurrence,
  renderEvent,
  ariaLabel,
}: GridProps<TRow> & { readonly days: readonly Date[] }) {
  return (
    <div
      className="base-calendar__time"
      role="grid"
      aria-label={ariaLabel}
      style={{ gridTemplateColumns: `4rem repeat(${days.length}, minmax(0, 1fr))` }}
    >
      <div />
      {days.map((day) => (
        <div
          key={calendarHeaderKey(day)}
          className={joinClassNames(
            'base-calendar__time-head',
            isSameCalendarDay(day, today) && 'base-calendar__time-head--today',
          )}
        >
          {day.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric' })}
        </div>
      ))}
      <div className="base-calendar__hour">All day</div>
      {days.map((day) => (
        <div key={`all-${calendarHeaderKey(day)}`} className="base-calendar__slot">
          {filterRowsOnCalendarDay(data, day, getOccurrence)
            .filter((row) => getOccurrence(row)?.allDay)
            .map((row) => (
              <div key={getRowId(row)} className="base-calendar__event">
                {renderEvent({ row, rowId: getRowId(row) })}
              </div>
            ))}
        </div>
      ))}
      {BASE_CALENDAR_HOURS.map((hour) => (
        <HourRow
          key={hour}
          hour={hour}
          days={days}
          data={data}
          getRowId={getRowId}
          getOccurrence={getOccurrence}
          renderEvent={renderEvent}
        />
      ))}
    </div>
  )
}

function HourRow<TRow>({
  hour,
  days,
  data,
  getRowId,
  getOccurrence,
  renderEvent,
}: Pick<BaseCalendarProps<TRow>, 'data' | 'getRowId' | 'getOccurrence' | 'renderEvent'> & {
  readonly hour: number
  readonly days: readonly Date[]
}) {
  return (
    <>
      <div className="base-calendar__hour">{String(hour).padStart(2, '0')}</div>
      {days.map((day) => (
        <div key={`${calendarHeaderKey(day)}-${hour}`} className="base-calendar__slot">
          {filterRowsOnCalendarDay(data, day, getOccurrence)
            .filter((row) => {
              const occurrence = getOccurrence(row)
              return occurrence != null && !occurrence.allDay && occurrence.at.getHours() === hour
            })
            .map((row) => (
              <div key={getRowId(row)} className="base-calendar__event">
                {renderEvent({ row, rowId: getRowId(row) })}
              </div>
            ))}
        </div>
      ))}
    </>
  )
}

function calendarHeaderKey(date: Date): string {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`
}
