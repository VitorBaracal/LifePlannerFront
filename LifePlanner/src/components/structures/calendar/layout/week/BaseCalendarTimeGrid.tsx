import type { DragEvent, ReactNode } from 'react'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { useAppLanguage } from '@/shared/hooks/app/useAppLanguage'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { BaseCalendarDropSlot, BaseCalendarOccurrence } from '@/shared/types/app/components/structures/calendar/BaseCalendarTypes'
import {
  BASE_CALENDAR_HOURS,
  filterRowsOnCalendarDay,
  isSameCalendarDay,
} from '@/shared/utils/components/structures/calendar/baseCalendarHelpers'

/**
 * Created at: 11/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Day and week time grid. The all-day band and each hour are drop slots.
 */

export type BaseCalendarTimeGridProps<TRow> = {
  readonly days: readonly Date[]
  readonly today: Date
  readonly label: string
  readonly data: readonly TRow[]
  readonly getRowId: (row: TRow) => string
  readonly getOccurrence: (row: TRow) => BaseCalendarOccurrence | null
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
  renderEvent,
  onDragOver,
  onDrop,
}: BaseCalendarTimeGridProps<TRow>) {
  const dictionary = useAppDictionary()
  const language = useAppLanguage()

  return (
    <div
      className="base-calendar__time"
      role="grid"
      aria-label={label}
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
          {day.toLocaleDateString(language, { weekday: 'short', day: 'numeric' })}
        </div>
      ))}
      <div className="base-calendar__hour">{dictionary(EnumAppDictionary.structures.CALENDAR_ALL_DAY)}</div>
      {days.map((day) => (
        <div
          key={`all-${calendarHeaderKey(day)}`}
          className="base-calendar__slot"
          onDragOver={onDragOver}
          onDrop={(event) => {
            event.preventDefault()
            onDrop?.(day, 'allDay')
          }}
        >
          {filterRowsOnCalendarDay(data, day, getOccurrence)
            .filter((row) => getOccurrence(row)?.allDay)
            .map((row) => (
              <div key={getRowId(row)}>{renderEvent(row)}</div>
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
          onDragOver={onDragOver}
          onDrop={onDrop}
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
  onDragOver,
  onDrop,
}: Pick<
  BaseCalendarTimeGridProps<TRow>,
  'data' | 'getRowId' | 'getOccurrence' | 'renderEvent' | 'onDragOver' | 'onDrop'
> & {
  readonly hour: number
  readonly days: readonly Date[]
}) {
  return (
    <>
      <div className="base-calendar__hour">{String(hour).padStart(2, '0')}</div>
      {days.map((day) => (
        <div
          key={`${calendarHeaderKey(day)}-${hour}`}
          className="base-calendar__slot"
          onDragOver={onDragOver}
          onDrop={(event) => {
            event.preventDefault()
            onDrop?.(day, hour)
          }}
        >
          {filterRowsOnCalendarDay(data, day, getOccurrence)
            .filter((row) => {
              const occurrence = getOccurrence(row)
              return occurrence != null && !occurrence.allDay && occurrence.at.getHours() === hour
            })
            .map((row) => (
              <div key={getRowId(row)}>{renderEvent(row)}</div>
            ))}
        </div>
      ))}
    </>
  )
}

function calendarHeaderKey(date: Date): string {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`
}
