import { useMemo, type DragEvent, type ReactNode } from 'react'
import { useAppLanguage } from '@/shared/hooks/app/useAppLanguage'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { BaseCalendarDropSlot, BaseCalendarOccurrence } from '@/shared/types/app/components/structures/calendar/BaseCalendarTypes'
import {
  buildCalendarMonthCells,
  filterRowsOnCalendarDay,
  isSameCalendarDay,
} from '@/shared/utils/components/structures/calendar/baseCalendarHelpers'

/**
 * Created at: 11/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Month grid. Each day scrolls its events and reports a drop on the cell.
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

        return (
          <div
            key={cell.date.toISOString()}
            className={joinClassNames(
              'base-calendar__day',
              cell.outside && 'base-calendar__day--outside',
              isSameCalendarDay(cell.date, today) && 'base-calendar__day--today',
            )}
            role="gridcell"
            onDragOver={(event) => {
              onDragOver?.(event)
              event.currentTarget.classList.add('base-calendar__day--drop-target')
            }}
            onDragLeave={(event) => {
              const next = event.relatedTarget
              if (next instanceof Node && event.currentTarget.contains(next)) {
                return
              }
              event.currentTarget.classList.remove('base-calendar__day--drop-target')
            }}
            onDrop={(event) => {
              event.preventDefault()
              event.currentTarget.classList.remove('base-calendar__day--drop-target')
              onDrop?.(cell.date, 'day')
            }}
          >
            <span className="base-calendar__day-number">{cell.date.getDate()}</span>
            {rows.length > 0 ? (
              <div className="base-calendar__day-events">
                {rows.map((row) => (
                  <div key={getRowId(row)} className="base-calendar__day-events-item">
                    {renderEvent(row)}
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        )
      })}
    </div>
  )
}
