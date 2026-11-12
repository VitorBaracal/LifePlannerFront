import { ToggleGroup } from '@/components/core/controls/ToggleGroup'
import type { BaseTimelineType } from '@/shared/types/app/components/structures/timeline/BaseTimelineTypes'

/**
 * Created at: 11/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Timeline type switcher. It stays in the body, not on the DataView bar.
 */

const TYPE_OPTIONS: readonly { id: BaseTimelineType; label: string }[] = [
  { id: 'vertical', label: 'Vertical' },
  { id: 'horizontal', label: 'Horizontal' },
  { id: 'agenda', label: 'Agenda' },
  { id: 'span', label: 'Span' },
]

export type BaseTimelineTypeSwitcherProps = {
  readonly value: BaseTimelineType
  readonly onChange: (type: BaseTimelineType) => void
}

export function BaseTimelineTypeSwitcher({ value, onChange }: BaseTimelineTypeSwitcherProps) {
  return (
    <div className="base-timeline__switcher">
      <ToggleGroup options={TYPE_OPTIONS} value={value} onChange={onChange} aria-label="Timeline type" />
    </div>
  )
}
