import { BaseCalendarPeriodPickerDateGrid } from '@/components/structures/calendar/layout/chrome/BaseCalendarPeriodPickerDateGrid'

/**
 * Created at: 10/12/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Floating week period picker for the collection calendar.
 */

export type BaseCalendarPeriodPickerWeekProps = {
  readonly anchor: Date
  readonly onSelect: (next: Date) => void
}

export function BaseCalendarPeriodPickerWeek({
  anchor,
  onSelect,
}: BaseCalendarPeriodPickerWeekProps) {
  return <BaseCalendarPeriodPickerDateGrid mode="week" anchor={anchor} onSelect={onSelect} />
}
