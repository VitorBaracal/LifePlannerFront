import { X } from 'lucide-react'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import type { SprintAppliedFilterChip } from '@/shared/utils/modules/tsk/sprint/buildSprintAppliedFilterChips'

/**
 * Created at: 18/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Count line and removable chips for the filters currently applied to the sprint list.
 */

export type SprintAppliedFiltersProps = {
  readonly count: number
  readonly total: number | null
  readonly chips: readonly SprintAppliedFilterChip[]
  readonly onRemove: (field: string) => void
  readonly onClear: () => void
}

export function SprintAppliedFilters({
  count,
  total,
  chips,
  onRemove,
  onClear,
}: SprintAppliedFiltersProps) {
  const dictionary = useAppDictionary()
  const narrowed = total != null && total !== count
  const countLabel = narrowed
    ? dictionary(
        count === 1
          ? EnumAppDictionary.tsk.SPRINT_COUNT_OF_ONE
          : EnumAppDictionary.tsk.SPRINT_COUNT_OF_MANY,
        { count: String(count), total: String(total) },
      )
    : dictionary(
        count === 1 ? EnumAppDictionary.tsk.SPRINT_COUNT_ONE : EnumAppDictionary.tsk.SPRINT_COUNT_MANY,
        { count: String(count) },
      )

  return (
    <div className="sprint-applied-filters">
      <span className="sprint-applied-filters__count">{countLabel}</span>
      {chips.map((chip) => (
        <button
          key={chip.id}
          type="button"
          className="sprint-applied-filters__chip"
          onClick={() => onRemove(chip.id)}
        >
          <span>{chip.label}</span>
          <X size={12} strokeWidth={2} aria-hidden="true" />
        </button>
      ))}
      {chips.length > 0 ? (
        <button type="button" className="sprint-applied-filters__clear" onClick={onClear}>
          {dictionary(EnumAppDictionary.tsk.SPRINT_FILTERS_CLEAR)}
        </button>
      ) : null}
    </div>
  )
}
