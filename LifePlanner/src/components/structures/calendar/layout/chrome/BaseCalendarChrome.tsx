import { BaseButton } from '@/components/core/buttons/BaseButton'
import { ToggleGroup } from '@/components/core/controls/ToggleGroup'
import type { BaseCalendarScale } from '@/shared/types/app/components/structures/calendar/BaseCalendarTypes'

/**
 * Created at: 11/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Calendar toolbar: heading, previous/today/next, and the day, week, or month switch.
 */

const SCALE_OPTIONS = [
  { id: 'day' as const, label: 'Day' },
  { id: 'week' as const, label: 'Week' },
  { id: 'month' as const, label: 'Month' },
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
  return (
    <div className="base-calendar__toolbar">
      <strong>{heading}</strong>
      <div className="base-calendar__nav">
        <BaseButton type="button" variant="ghost" size="sm" onClick={onPrevious}>
          Previous
        </BaseButton>
        <BaseButton type="button" variant="ghost" size="sm" onClick={onToday}>
          Today
        </BaseButton>
        <BaseButton type="button" variant="ghost" size="sm" onClick={onNext}>
          Next
        </BaseButton>
      </div>
      <ToggleGroup
        options={SCALE_OPTIONS}
        value={scale}
        onChange={onScaleChange}
        aria-label="Calendar scale"
      />
    </div>
  )
}
