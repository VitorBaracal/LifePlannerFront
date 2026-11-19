import { EnumSprintStatus, type SprintStatus } from '@/shared/enums/app/modules/tsk/EnumSprintStatus'

/**
 * Created at: 19/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Status mark. Launched is an open circle, in progress is half filled, suspended pauses, finished checks.
 */

export type SprintStatusIconProps = {
  readonly status: SprintStatus
}

export function SprintStatusIcon({ status }: SprintStatusIconProps) {
  if (status === EnumSprintStatus.FINISHED) {
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill="currentColor" />
        <path d="m8.5 12 2.5 2.5 4.5-5" fill="none" stroke="var(--color-surface)" strokeWidth="2.2" />
      </svg>
    )
  }

  if (status === EnumSprintStatus.IN_PROGRESS) {
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.75" />
        <path d="M12 6.5a5.5 5.5 0 0 1 0 11z" fill="currentColor" />
      </svg>
    )
  }

  if (status === EnumSprintStatus.SUSPENDED) {
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.75" />
        <path d="M10 9.5v5M14 9.5v5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <circle
        cx="12"
        cy="12"
        r="8.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeDasharray="3.2 2.6"
      />
    </svg>
  )
}
