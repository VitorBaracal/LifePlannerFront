import { useMemo, type DragEvent, type ReactNode } from 'react'
import { useAppLanguage } from '@/shared/hooks/app/useAppLanguage'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { BaseCalendarDropSlot, BaseCalendarOccurrence } from '@/shared/types/app/components/structures/calendar/BaseCalendarTypes'
import {
  BASE_CALENDAR_MONTH_EVENT_LIMIT,
  buildCalendarMonthCells,
  filterRowsOnCalendarDay,
  isSameCalendarDay,
} from '@/shared/utils/components/structures/calendar/baseCalendarHelpers'

/**
 * Created at: 11/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Month grid. Each day keeps at most three events and reports a drop on the cell.
 */

export type BaseCalendarMonthGridProps<TRow> = {
  readonly anchor: Date
  readonly today: Date
  readonly label: string
  readonly data: readonly TRow[]
  readonly getRowId: (row: TRow) => string
  readonly getOccurrence: (row: TRow) => BaseCalendarOccurrence | null
  readonly renderEvent: (row: TRow) => ReactNode
  readonly onDragOver?: (event: DragEvent<HTMLElement>) => void
  readonly onDrop?: (day: Date, slot: BaseCalendarDropSlot) => void
}

export function BaseCalendarMonthGrid<TRow>({
  anchor,
  today,
  label,
  data,
  getRowId,
  getOccurrence,
  renderEvent,
  onDragOver,
  onDrop,
}: BaseCalendarMonthGridProps<TRow>) {
  const cells = buildCalendarMonthCells(anchor)
  const language = useAppLanguage()
  const weekdays = useMemo(() => {
    const monday = new Date(2024, 0, 1)
    return Array.from({ length: 7 }, (_, index) => {
      const day = new Date(monday)
      day.setDate(monday.getDate() + index)
      return day.toLocaleDateString(language, { weekday: 'short' })
    })
  }, [language])

  return (
    <div className="base-calendar__month" role="grid" aria-label={label}>
      {weekdays.map((weekday, index) => (
        <div key={index} className="base-calendar__dow" role="columnheader">
          {weekday}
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
            onDragOver={onDragOver}
            onDrop={(event) => {
              event.preventDefault()
              onDrop?.(cell.date, 'day')
            }}
          >
            <span className="base-calendar__day-number">{cell.date.getDate()}</span>
            {visible.map((row) => (
              <div key={getRowId(row)}>{renderEvent(row)}</div>
            ))}
            {hidden > 0 ? <span className="base-calendar__more">+{hidden}</span> : null}
          </div>
        )
      })}
    </div>
  )
}
