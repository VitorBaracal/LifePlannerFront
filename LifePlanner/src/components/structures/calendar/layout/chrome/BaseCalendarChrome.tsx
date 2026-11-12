import { useMemo } from 'react'
import { BaseButton } from '@/components/core/buttons/BaseButton'
import { ToggleGroup } from '@/components/core/controls/ToggleGroup'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import type { BaseCalendarScale } from '@/shared/types/app/components/structures/calendar/BaseCalendarTypes'

/**
 * Created at: 11/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Calendar toolbar: heading, previous/today/next, and the day, week, or month switch.
 */

const SCALE_IDS = [
  { id: 'day' as const, copyId: EnumAppDictionary.structures.CALENDAR_DAY },
  { id: 'week' as const, copyId: EnumAppDictionary.structures.CALENDAR_WEEK },
  { id: 'month' as const, copyId: EnumAppDictionary.structures.CALENDAR_MONTH },
]

export type BaseCalendarChromeProps = {
  readonly heading: string
  readonly scale: BaseCalendarScale
  readonly onScaleChange: (scale: BaseCalendarScale) => void
  readonly onPrevious: () => void
  readonly onToday: () => void
  readonly onNext: () => void
}

export function BaseCalendarChrome({
  heading,
  scale,
  onScaleChange,
  onPrevious,
  onToday,
  onNext,
}: BaseCalendarChromeProps) {
  const dictionary = useAppDictionary()
  const scaleOptions = useMemo(
    () => SCALE_IDS.map((option) => ({ id: option.id, label: dictionary(option.copyId) })),
    [dictionary],
  )

  return (
    <div className="base-calendar__toolbar">
      <strong>{heading}</strong>
      <div className="base-calendar__nav">
        <BaseButton type="button" variant="ghost" size="sm" onClick={onPrevious}>
          {dictionary(EnumAppDictionary.structures.CALENDAR_PREVIOUS)}
        </BaseButton>
        <BaseButton type="button" variant="ghost" size="sm" onClick={onToday}>
          {dictionary(EnumAppDictionary.structures.CALENDAR_TODAY)}
        </BaseButton>
        <BaseButton type="button" variant="ghost" size="sm" onClick={onNext}>
          {dictionary(EnumAppDictionary.structures.CALENDAR_NEXT)}
        </BaseButton>
      </div>
      <ToggleGroup
        options={scaleOptions}
        value={scale}
        onChange={onScaleChange}
        aria-label={dictionary(EnumAppDictionary.structures.CALENDAR_SCALE)}
      />
    </div>
  )
}
