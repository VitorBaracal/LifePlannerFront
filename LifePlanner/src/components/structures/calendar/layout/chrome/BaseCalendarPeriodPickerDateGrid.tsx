import { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { useAppLanguage } from '@/shared/hooks/app/useAppLanguage'
import {
  buildCalendarMonthCells,
  buildCalendarWeekdayNarrowLabels,
  isSameCalendarDay,
  startOfCalendarDay,
  startOfCalendarWeek,
} from '@/shared/utils/components/structures/calendar/baseCalendarHelpers'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 10/12/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Shared month date grid for the day and week floating period pickers.
 */

export type BaseCalendarPeriodPickerDateGridProps = {
  readonly mode: 'day' | 'week'
  readonly anchor: Date
  readonly onSelect: (next: Date) => void
}

export function BaseCalendarPeriodPickerDateGrid({
  mode,
  anchor,
  onSelect,
}: BaseCalendarPeriodPickerDateGridProps) {
  const dictionary = useAppDictionary()
  const language = useAppLanguage()
  const [viewAnchor, setViewAnchor] = useState(() => startOfCalendarDay(anchor))
  const cells = useMemo(() => buildCalendarMonthCells(viewAnchor), [viewAnchor])
  const weekStart = startOfCalendarWeek(anchor)
  const weekdays = useMemo(() => buildCalendarWeekdayNarrowLabels(language), [language])
  const monthLabel = viewAnchor.toLocaleDateString(language, { month: 'long', year: 'numeric' })

  function shiftMonth(direction: -1 | 1) {
    setViewAnchor(new Date(viewAnchor.getFullYear(), viewAnchor.getMonth() + direction, 1))
  }

  return (
    <div
      className={joinClassNames(
        'base-calendar-period-picker',
        mode === 'day' ? 'base-calendar-period-picker--day' : 'base-calendar-period-picker--week',
      )}
    >
      <div className="base-calendar-period-picker__year-bar">
        <button
          type="button"
          className="base-calendar-period-picker__year-nav"
          aria-label={dictionary(EnumAppDictionary.structures.CALENDAR_PREVIOUS)}
          onClick={() => shiftMonth(-1)}
        >
          <ChevronLeft size={16} strokeWidth={2.25} aria-hidden="true" />
        </button>
        <span className="base-calendar-period-picker__year-label base-calendar-period-picker__year-label--month">
          {monthLabel}
        </span>
        <button
          type="button"
          className="base-calendar-period-picker__year-nav"
          aria-label={dictionary(EnumAppDictionary.structures.CALENDAR_NEXT)}
          onClick={() => shiftMonth(1)}
        >
          <ChevronRight size={16} strokeWidth={2.25} aria-hidden="true" />
        </button>
      </div>
      <div className="base-calendar-period-picker__dows">
        {weekdays.map((label, index) => (
          <span key={index} className="base-calendar-period-picker__dow">
            {label}
          </span>
        ))}
      </div>
      <div className="base-calendar-period-picker__days">
        {cells.map((cell) => {
          const selectedDay = isSameCalendarDay(cell.date, anchor)
          const inSelectedWeek =
            mode === 'week' && isSameCalendarDay(startOfCalendarWeek(cell.date), weekStart)

          return (
            <button
              key={cell.date.toISOString()}
              type="button"
              className={joinClassNames(
                'base-calendar-period-picker__day',
                cell.outside && 'base-calendar-period-picker__day--outside',
                inSelectedWeek && 'base-calendar-period-picker__day--week',
                selectedDay && 'base-calendar-period-picker__day--selected',
              )}
              onClick={() => onSelect(startOfCalendarDay(cell.date))}
            >
              {cell.date.getDate()}
            </button>
          )
        })}
      </div>
    </div>
  )
}
