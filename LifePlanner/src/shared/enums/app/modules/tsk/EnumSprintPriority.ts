import { EnumAppDictionary, type AppDictionaryId } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'

/**
 * Created at: 15/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Enum responsible for sprint priority values stored by the API.
 */
export const EnumSprintPriority = {
  LOW: 'LOW',
  MEDIUM: 'MEDIUM',
  HIGH: 'HIGH',
  CRITICAL: 'CRITICAL',
} as const

export type SprintPriority = (typeof EnumSprintPriority)[keyof typeof EnumSprintPriority]

export type SprintPriorityDefinition = {
  readonly id: SprintPriority
  readonly label: AppDictionaryId
}

/**
 * Registry of sprint priorities from lowest to highest.
 */
export const EnumSprintPriorityRegistry: Record<SprintPriority, SprintPriorityDefinition> = {
  [EnumSprintPriority.LOW]: {
    id: EnumSprintPriority.LOW,
    label: EnumAppDictionary.tsk.PRIORITY_LOW,
  },
  [EnumSprintPriority.MEDIUM]: {
    id: EnumSprintPriority.MEDIUM,
    label: EnumAppDictionary.tsk.PRIORITY_MEDIUM,
  },
  [EnumSprintPriority.HIGH]: {
    id: EnumSprintPriority.HIGH,
    label: EnumAppDictionary.tsk.PRIORITY_HIGH,
  },
  [EnumSprintPriority.CRITICAL]: {
    id: EnumSprintPriority.CRITICAL,
    label: EnumAppDictionary.tsk.PRIORITY_CRITICAL,
  },
}

/**
 * Returns sprint priorities from lowest to highest.
 */
export function getSprintPriorityList(): readonly SprintPriorityDefinition[] {
  return [
    EnumSprintPriorityRegistry[EnumSprintPriority.LOW],
    EnumSprintPriorityRegistry[EnumSprintPriority.MEDIUM],
    EnumSprintPriorityRegistry[EnumSprintPriority.HIGH],
    EnumSprintPriorityRegistry[EnumSprintPriority.CRITICAL],
  ]
}

/**
 * True when `value` is a persisted sprint priority.
 */
export function isSprintPriority(value: string | null | undefined): value is SprintPriority {
  return (
    value === EnumSprintPriority.LOW ||
    value === EnumSprintPriority.MEDIUM ||
    value === EnumSprintPriority.HIGH ||
    value === EnumSprintPriority.CRITICAL
  )
}
