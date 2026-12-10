import { BaseCalendarPeriodPickerDay } from '@/components/structures/calendar/layout/chrome/BaseCalendarPeriodPickerDay'
import { BaseCalendarPeriodPickerMonth } from '@/components/structures/calendar/layout/chrome/BaseCalendarPeriodPickerMonth'
import { BaseCalendarPeriodPickerWeek } from '@/components/structures/calendar/layout/chrome/BaseCalendarPeriodPickerWeek'
import type { BaseCalendarScale } from '@/shared/types/app/components/structures/calendar/BaseCalendarTypes'

/**
 * Created at: 01/12/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Floating period picker router for day, week, or month calendar scales.
 */

export type BaseCalendarPeriodPickerProps = {
  readonly scale: BaseCalendarScale
  readonly anchor: Date
  readonly onSelect: (next: Date) => void
}

export function BaseCalendarPeriodPicker({ scale, anchor, onSelect }: BaseCalendarPeriodPickerProps) {
  if (scale === 'month') {
    return <BaseCalendarPeriodPickerMonth anchor={anchor} onSelect={onSelect} />
  }

  if (scale === 'week') {
    return <BaseCalendarPeriodPickerWeek anchor={anchor} onSelect={onSelect} />
  }

  return <BaseCalendarPeriodPickerDay anchor={anchor} onSelect={onSelect} />
}
