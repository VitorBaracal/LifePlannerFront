import { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { useAppLanguage } from '@/shared/hooks/app/useAppLanguage'
import {
  buildCalendarMonthShortLabels,
  clampCalendarDayInMonth,
} from '@/shared/utils/components/structures/calendar/baseCalendarHelpers'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 10/12/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Floating month period picker: year stepper and 3×4 month grid.
 */

export type BaseCalendarPeriodPickerMonthProps = {
  readonly anchor: Date
  readonly onSelect: (next: Date) => void
}

export function BaseCalendarPeriodPickerMonth({
  anchor,
  onSelect,
}: BaseCalendarPeriodPickerMonthProps) {
  const dictionary = useAppDictionary()
  const language = useAppLanguage()
  const [viewYear, setViewYear] = useState(anchor.getFullYear())
  const months = useMemo(() => buildCalendarMonthShortLabels(language), [language])

  return (
    <div className="base-calendar-period-picker base-calendar-period-picker--month">
      <div className="base-calendar-period-picker__year-bar">
        <button
          type="button"
          className="base-calendar-period-picker__year-nav"
          aria-label={dictionary(EnumAppDictionary.structures.CALENDAR_PREVIOUS)}
          onClick={() => setViewYear((year) => year - 1)}
        >
          <ChevronLeft size={16} strokeWidth={2.25} aria-hidden="true" />
        </button>
        <span className="base-calendar-period-picker__year-label">{viewYear}</span>
        <button
          type="button"
          className="base-calendar-period-picker__year-nav"
          aria-label={dictionary(EnumAppDictionary.structures.CALENDAR_NEXT)}
          onClick={() => setViewYear((year) => year + 1)}
        >
          <ChevronRight size={16} strokeWidth={2.25} aria-hidden="true" />
        </button>
      </div>
      <div
        className="base-calendar-period-picker__month-grid"
        role="listbox"
        aria-label={dictionary(EnumAppDictionary.structures.CALENDAR_MONTH)}
      >
        {months.map((label, month) => {
          const selected = month === anchor.getMonth() && viewYear === anchor.getFullYear()
          return (
            <button
              key={month}
              type="button"
              role="option"
              aria-selected={selected}
              className={joinClassNames(
                'base-calendar-period-picker__month-cell',
                selected && 'base-calendar-period-picker__month-cell--selected',
              )}
              onClick={() => onSelect(clampCalendarDayInMonth(viewYear, month, anchor.getDate()))}
            >
              {label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
