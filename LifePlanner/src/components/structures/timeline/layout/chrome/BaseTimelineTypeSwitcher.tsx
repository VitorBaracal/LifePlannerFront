import { useMemo } from 'react'
import { ToggleGroup } from '@/components/core/controls/ToggleGroup'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import type { BaseTimelineType } from '@/shared/types/app/components/structures/timeline/BaseTimelineTypes'

/**
 * Created at: 11/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Timeline type switcher. It stays in the body, not on the DataView bar.
 */

const TYPE_IDS: readonly { id: BaseTimelineType; copyId: (typeof EnumAppDictionary.structures)[keyof typeof EnumAppDictionary.structures] }[] = [
  { id: 'vertical', copyId: EnumAppDictionary.structures.TIMELINE_VERTICAL },
  { id: 'horizontal', copyId: EnumAppDictionary.structures.TIMELINE_HORIZONTAL },
  { id: 'agenda', copyId: EnumAppDictionary.structures.TIMELINE_AGENDA },
  { id: 'span', copyId: EnumAppDictionary.structures.TIMELINE_SPAN },
]

export type BaseTimelineTypeSwitcherProps = {
  readonly value: BaseTimelineType
  readonly onChange: (type: BaseTimelineType) => void
}

export function BaseTimelineTypeSwitcher({ value, onChange }: BaseTimelineTypeSwitcherProps) {
  const dictionary = useAppDictionary()
  const options = useMemo(
    () => TYPE_IDS.map((option) => ({ id: option.id, label: dictionary(option.copyId) })),
    [dictionary],
  )

  return (
    <div className="base-timeline__switcher">
      <ToggleGroup options={options} value={value} onChange={onChange} aria-label={dictionary(EnumAppDictionary.structures.TIMELINE_TYPE)} />
    </div>
  )
}
