import { EnumAppDictionary, type AppDictionaryId } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'

/**
 * Created at: 16/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Enum responsible for task status values stored by the API.
 */
export const EnumTaskStatus = {
  LAUNCHED: 'LAUNCHED',
  IN_PROGRESS: 'IN_PROGRESS',
  SUSPENDED: 'SUSPENDED',
  FINISHED: 'FINISHED',
  CANCELLED: 'CANCELLED',
} as const

export type TaskStatus = (typeof EnumTaskStatus)[keyof typeof EnumTaskStatus]

export type TaskStatusDefinition = {
  readonly id: TaskStatus
  readonly label: AppDictionaryId
}

/**
 * Registry of task statuses. {@link EnumTaskStatus.FINISHED} is the only concluded state.
 */
export const EnumTaskStatusRegistry: Record<TaskStatus, TaskStatusDefinition> = {
  [EnumTaskStatus.LAUNCHED]: {
    id: EnumTaskStatus.LAUNCHED,
    label: EnumAppDictionary.tsk.STATUS_LAUNCHED,
  },
  [EnumTaskStatus.IN_PROGRESS]: {
    id: EnumTaskStatus.IN_PROGRESS,
    label: EnumAppDictionary.tsk.STATUS_IN_PROGRESS,
  },
  [EnumTaskStatus.SUSPENDED]: {
    id: EnumTaskStatus.SUSPENDED,
    label: EnumAppDictionary.tsk.STATUS_SUSPENDED,
  },
  [EnumTaskStatus.FINISHED]: {
    id: EnumTaskStatus.FINISHED,
    label: EnumAppDictionary.tsk.STATUS_FINISHED,
  },
  [EnumTaskStatus.CANCELLED]: {
    id: EnumTaskStatus.CANCELLED,
    label: EnumAppDictionary.tsk.STATUS_CANCELLED,
  },
}

/**
 * True when `value` is a persisted task status.
 */
export function isTaskStatus(value: string | null | undefined): value is TaskStatus {
  return (
    value === EnumTaskStatus.LAUNCHED ||
    value === EnumTaskStatus.IN_PROGRESS ||
    value === EnumTaskStatus.SUSPENDED ||
    value === EnumTaskStatus.FINISHED ||
    value === EnumTaskStatus.CANCELLED
  )
}
