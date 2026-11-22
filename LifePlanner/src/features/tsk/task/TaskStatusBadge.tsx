import { TaskStatusIcon } from '@/features/tsk/task/TaskStatusIcon'
import { EnumTaskStatusRegistry, isTaskStatus } from '@/shared/enums/app/modules/tsk/EnumTaskStatus'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { getBaseTableStatusBadgeClassName } from '@/shared/utils/components/structures/table/core/baseTableFieldBadgeHelpers'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 16/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Status pill for a task, using the shared status colors and the status mark.
 */

export type TaskStatusBadgeProps = {
  readonly status: string
}

export function TaskStatusBadge({ status }: TaskStatusBadgeProps) {
  const dictionary = useAppDictionary()
  const label = isTaskStatus(status) ? dictionary(EnumTaskStatusRegistry[status].label) : status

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
      {isTaskStatus(status) ? <TaskStatusIcon status={status} /> : null}
      {label}
    </span>
  )
}
