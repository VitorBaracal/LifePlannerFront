import { SprintStatusIcon } from '@/features/tsk/sprint/SprintStatusIcon'
import { EnumTaskStatus, type TaskStatus } from '@/shared/enums/app/modules/tsk/EnumTaskStatus'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Task status mark. Shares the sprint marks and adds a crossed circle for cancelled.
 */

export type TaskStatusIconProps = {
  readonly status: TaskStatus
}

export function TaskStatusIcon({ status }: TaskStatusIconProps) {
  if (status === EnumTaskStatus.CANCELLED) {
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.75" />
        <path d="m9.5 9.5 5 5M14.5 9.5l-5 5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    )
  }

  return <SprintStatusIcon status={status} />
}
