import { EnumAppDictionary, type AppDictionaryId } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Enum responsible for the period the task dashboard measures.
 */
export const EnumTaskDashboardRange = {
  WEEK: 'week',
  MONTH: 'month',
  QUARTER: 'quarter',
} as const

export type TaskDashboardRange = (typeof EnumTaskDashboardRange)[keyof typeof EnumTaskDashboardRange]

export type TaskDashboardRangeDefinition = {
  readonly id: TaskDashboardRange
  readonly label: AppDictionaryId
  readonly bucketDays: number
  readonly bucketCount: number
}

/**
 * Registry of dashboard periods. The period length is `bucketDays × bucketCount`, ending today.
 */
export const EnumTaskDashboardRangeRegistry: Record<TaskDashboardRange, TaskDashboardRangeDefinition> = {
  [EnumTaskDashboardRange.WEEK]: {
    id: EnumTaskDashboardRange.WEEK,
    label: EnumAppDictionary.tsk.TASK_DASHBOARD_RANGE_WEEK,
    bucketDays: 1,
    bucketCount: 7,
  },
  [EnumTaskDashboardRange.MONTH]: {
    id: EnumTaskDashboardRange.MONTH,
    label: EnumAppDictionary.tsk.TASK_DASHBOARD_RANGE_MONTH,
    bucketDays: 1,
    bucketCount: 30,
  },
  [EnumTaskDashboardRange.QUARTER]: {
    id: EnumTaskDashboardRange.QUARTER,
    label: EnumAppDictionary.tsk.TASK_DASHBOARD_RANGE_QUARTER,
    bucketDays: 7,
    bucketCount: 12,
  },
}

/**
 * Returns the dashboard periods from shortest to longest.
 */
export function getTaskDashboardRangeList(): readonly TaskDashboardRangeDefinition[] {
  return [
    EnumTaskDashboardRangeRegistry[EnumTaskDashboardRange.WEEK],
    EnumTaskDashboardRangeRegistry[EnumTaskDashboardRange.MONTH],
    EnumTaskDashboardRangeRegistry[EnumTaskDashboardRange.QUARTER],
  ]
}
