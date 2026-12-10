import { BaseCalendarPeriodPickerDateGrid } from '@/components/structures/calendar/layout/chrome/BaseCalendarPeriodPickerDateGrid'

/**
 * Created at: 10/12/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Floating day period picker for the collection calendar.
 */

export type BaseCalendarPeriodPickerDayProps = {
  readonly anchor: Date
  readonly onSelect: (next: Date) => void
}

export function BaseCalendarPeriodPickerDay({
  anchor,
  onSelect,
}: BaseCalendarPeriodPickerDayProps) {
  return <BaseCalendarPeriodPickerDateGrid mode="day" anchor={anchor} onSelect={onSelect} />
}
