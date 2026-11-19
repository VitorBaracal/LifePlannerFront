import { EnumSprintPriority, type SprintPriority } from '@/shared/enums/app/modules/tsk/EnumSprintPriority'

/**
 * Created at: 18/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Priority mark. Bars grow from low to high. Critical is an alert.
 */

const BARS = [0, 1, 2] as const

const LEVEL: Record<SprintPriority, number> = {
  [EnumSprintPriority.LOW]: 1,
  [EnumSprintPriority.MEDIUM]: 2,
  [EnumSprintPriority.HIGH]: 3,
  [EnumSprintPriority.CRITICAL]: 4,
}

export type SprintPriorityIconProps = {
  readonly priority: SprintPriority
}

export function SprintPriorityIcon({ priority }: SprintPriorityIconProps) {
  const level = LEVEL[priority]

  if (level === 4) {
    return (
      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
        <rect x="1.5" y="1.5" width="13" height="13" rx="3.5" fill="currentColor" />
        <path className="sprint-priority-icon__mark" d="M8 4.6v4.1M8 11.1v.2" stroke="var(--color-surface)" strokeWidth="1.9" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
      {BARS.map((index) => (
        <rect
          key={index}
          x={2 + index * 4.5}
          y={10.5 - index * 3.5}
          width="3"
          height={3.5 + index * 3.5}
          rx="1"
          fill="currentColor"
          opacity={index < level ? 1 : 0.28}
        />
      ))}
    </svg>
  )
}
