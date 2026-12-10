import { useEffect, useState, type DragEvent, type ReactNode } from 'react'
import { BaseScroll } from '@/components/core/scroll/BaseScroll'
import { useAppLanguage } from '@/shared/hooks/app/useAppLanguage'
import type { BaseCalendarDropSlot, BaseCalendarOccurrence } from '@/shared/types/app/components/structures/calendar/BaseCalendarTypes'
import {
  BASE_CALENDAR_HOURS,
  calendarDayKey,
  calendarNowLineOffsetRatio,
  filterRowsOnCalendarDay,
  formatCalendarNowBadge,
  isSameCalendarDay,
} from '@/shared/utils/components/structures/calendar/baseCalendarHelpers'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 11/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Day and week time grid. Fixed hour gutter, day headers, 2-hour rows, side-by-side day lanes.
 */

export type BaseCalendarTimeGridProps<TRow> = {
  readonly days: readonly Date[]
  readonly today: Date
  readonly label: string
  readonly data: readonly TRow[]
  readonly getRowId: (row: TRow) => string
  readonly getOccurrence: (row: TRow) => BaseCalendarOccurrence | null
  readonly getDaySummary?: (day: Date, rows: readonly TRow[]) => ReactNode
  readonly renderEvent: (row: TRow) => ReactNode
  readonly onDragOver?: (event: DragEvent<HTMLElement>) => void
  readonly onDrop?: (day: Date, slot: BaseCalendarDropSlot) => void
}

export function BaseCalendarTimeGrid<TRow>({
  days,
  today,
  label,
  data,
  getRowId,
  getOccurrence,
  getDaySummary,
  renderEvent,
  onDragOver,
  onDrop,
}: BaseCalendarTimeGridProps<TRow>) {
  const language = useAppLanguage()
  const columns = `4.25rem repeat(${days.length}, minmax(0, 1fr))`
  const [now, setNow] = useState(() => new Date())
  const showNowLine = days.some((day) => isSameCalendarDay(day, now))

  useEffect(() => {
    const tick = () => {
      setNow(new Date())
    }

    const dayIsVisible = () => days.some((day) => isSameCalendarDay(day, new Date()))
    if (!dayIsVisible()) {
      return
    }

    tick()
    const id = window.setInterval(tick, 1000)

    function onVisibility() {
      if (document.visibilityState === 'visible' && dayIsVisible()) {
        tick()
      }
    }

    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.clearInterval(id)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [days])

  return (
    <div className="base-calendar__time" role="grid" aria-label={label}>
      <BaseScroll className="base-calendar__time-scroll">
        <div className="base-calendar__time-heads" style={{ gridTemplateColumns: columns }}>
          <div className="base-calendar__time-head base-calendar__time-head--gutter" aria-hidden="true" />
          {days.map((day) => {
            const isToday = isSameCalendarDay(day, today)
            const weekday = day
              .toLocaleDateString(language, { weekday: 'short' })
              .replace(/\./g, '')
              .toUpperCase()
            const dayRows = filterRowsOnCalendarDay(data, day, getOccurrence)
            const summary = getDaySummary?.(day, dayRows)

            return (
              <div
                key={calendarDayKey(day)}
                className={joinClassNames(
                  'base-calendar__time-head',
                  isToday && 'base-calendar__time-head--today',
                )}
              >
                <span className="base-calendar__time-head-label">
                  {weekday} {day.getDate()}
                </span>
                {summary ? <span className="base-calendar__time-head-summary">{summary}</span> : null}
              </div>
            )
          })}
        </div>
        <div className="base-calendar__time-frame" style={{ gridTemplateColumns: columns }}>
          <div className="base-calendar__time-gutter" aria-hidden="true">
            {BASE_CALENDAR_HOURS.map((hour) => (
              <div key={hour} className="base-calendar__hour">
                <span className="base-calendar__hour-label">{`${String(hour).padStart(2, '0')}:00`}</span>
              </div>
            ))}
          </div>
          {days.map((day) => {
            const rows = filterRowsOnCalendarDay(data, day, getOccurrence)
            return (
              <div key={calendarDayKey(day)} className="base-calendar__time-day">
                <div className="base-calendar__time-slots">
                  {BASE_CALENDAR_HOURS.map((hour) => (
                    <div
                      key={`${calendarDayKey(day)}-${hour}`}
                      className="base-calendar__slot"
                      onDragOver={(event) => {
                        onDragOver?.(event)
                        event.currentTarget.classList.add('base-calendar__slot--drop-target')
                      }}
                      onDragLeave={(event) => {
                        const next = event.relatedTarget
                        if (next instanceof Node && event.currentTarget.contains(next)) {
                          return
                        }
                        event.currentTarget.classList.remove('base-calendar__slot--drop-target')
                      }}
                      onDrop={(event) => {
                        event.preventDefault()
                        event.currentTarget.classList.remove('base-calendar__slot--drop-target')
                        onDrop?.(day, hour)
                      }}
                    />
                  ))}
                </div>
                {rows.length > 0 ? (
                  <div className="base-calendar__day-lane">
                    {rows.map((row) => (
                      <div key={getRowId(row)} className="base-calendar__day-lane-event">
                        {renderEvent(row)}
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            )
          })}
          {showNowLine ? (
            <div
              className="base-calendar__now"
              style={{ top: `${calendarNowLineOffsetRatio(now) * 100}%` }}
              aria-hidden="true"
            >
              <span className="base-calendar__now-badge">{formatCalendarNowBadge(now, language)}</span>
              <span className="base-calendar__now-dot" />
              <div className="base-calendar__now-line" />
            </div>
          ) : null}
        </div>
      </BaseScroll>
    </div>
  )
}
