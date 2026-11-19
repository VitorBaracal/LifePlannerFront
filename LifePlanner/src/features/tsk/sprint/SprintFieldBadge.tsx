import { SprintPriorityIcon } from '@/features/tsk/sprint/SprintPriorityIcon'
import { SprintStatusIcon } from '@/features/tsk/sprint/SprintStatusIcon'
import {
  EnumSprintPriorityRegistry,
  isSprintPriority,
} from '@/shared/enums/app/modules/tsk/EnumSprintPriority'
import {
  EnumSprintStatusRegistry,
  isSprintStatus,
} from '@/shared/enums/app/modules/tsk/EnumSprintStatus'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import {
  getBaseTablePriorityBadgeClassName,
  getBaseTableStatusBadgeClassName,
} from '@/shared/utils/components/structures/table/core/baseTableFieldBadgeHelpers'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 15/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Status and priority marks for a sprint. Priority uses the same icon and color as the choice.
 */

export type SprintStatusBadgeProps = {
  readonly status: string
}

export function SprintStatusBadge({ status }: SprintStatusBadgeProps) {
  const dictionary = useAppDictionary()
  const label = isSprintStatus(status)
    ? dictionary(EnumSprintStatusRegistry[status].label)
    : status

  if (label === '') {
    return <>—</>
  }

  return (
    <span
      className={joinClassNames(
        'base-table-badge',
        'sprint-status-badge',
        getBaseTableStatusBadgeClassName(status),
      )}
    >
      {isSprintStatus(status) ? <SprintStatusIcon status={status} /> : null}
      {label}
    </span>
  )
}

export type SprintPriorityBadgeProps = {
  readonly priority: string
}

export function SprintPriorityBadge({ priority }: SprintPriorityBadgeProps) {
  const dictionary = useAppDictionary()
  const label = isSprintPriority(priority)
    ? dictionary(EnumSprintPriorityRegistry[priority].label)
    : priority

  if (label === '') {
    return <>—</>
  }

  return (
    <span
      className={joinClassNames(
        'base-table-badge',
        'sprint-priority-badge',
        getBaseTablePriorityBadgeClassName(priority),
      )}
    >
      {isSprintPriority(priority) ? <SprintPriorityIcon priority={priority} /> : null}
      {label}
    </span>
  )
}
