import { EnumAppDictionary, type AppDictionaryId } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'

/**
 * Created at: 15/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Enum responsible for sprint status values stored by the API.
 */
export const EnumSprintStatus = {
  LAUNCHED: 'LAUNCHED',
  IN_PROGRESS: 'IN_PROGRESS',
  SUSPENDED: 'SUSPENDED',
  FINISHED: 'FINISHED',
} as const

export type SprintStatus = (typeof EnumSprintStatus)[keyof typeof EnumSprintStatus]

export type SprintStatusDefinition = {
  readonly id: SprintStatus
  readonly label: AppDictionaryId
}

/**
 * Registry of sprint statuses in board order, each pointing at a dictionary sentence.
 */
export const EnumSprintStatusRegistry: Record<SprintStatus, SprintStatusDefinition> = {
  [EnumSprintStatus.LAUNCHED]: {
    id: EnumSprintStatus.LAUNCHED,
    label: EnumAppDictionary.tsk.STATUS_LAUNCHED,
  },
  [EnumSprintStatus.IN_PROGRESS]: {
    id: EnumSprintStatus.IN_PROGRESS,
    label: EnumAppDictionary.tsk.STATUS_IN_PROGRESS,
  },
  [EnumSprintStatus.SUSPENDED]: {
    id: EnumSprintStatus.SUSPENDED,
    label: EnumAppDictionary.tsk.STATUS_SUSPENDED,
  },
  [EnumSprintStatus.FINISHED]: {
    id: EnumSprintStatus.FINISHED,
    label: EnumAppDictionary.tsk.STATUS_FINISHED,
  },
}

/**
 * Returns sprint statuses in board order.
 */
export function getSprintStatusList(): readonly SprintStatusDefinition[] {
  return [
    EnumSprintStatusRegistry[EnumSprintStatus.LAUNCHED],
    EnumSprintStatusRegistry[EnumSprintStatus.IN_PROGRESS],
    EnumSprintStatusRegistry[EnumSprintStatus.SUSPENDED],
    EnumSprintStatusRegistry[EnumSprintStatus.FINISHED],
  ]
}

/**
 * True when `value` is a persisted sprint status.
 */
export function isSprintStatus(value: string | null | undefined): value is SprintStatus {
  return (
    value === EnumSprintStatus.LAUNCHED ||
    value === EnumSprintStatus.IN_PROGRESS ||
    value === EnumSprintStatus.SUSPENDED ||
    value === EnumSprintStatus.FINISHED
  )
}
