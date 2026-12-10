import type { BaseCalendarOccurrence } from '@/shared/types/app/components/structures/calendar/BaseCalendarTypes'
import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { isTaskClosed } from '@/shared/enums/app/modules/tsk/EnumTaskStatus'
import type { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'

/**
 * Created at: 01/12/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Calendar occurrence and visibility helpers for task rows.
 */

export type TaskCalendarDateField = 'dueDate' | 'startDate'

/**
 * Prefer due date for placement; fall back to start date when due is missing.
 */
export function resolveTaskCalendarDateField(task: ResponseGetTaskRowType): TaskCalendarDateField | null {
  if (task.dueDate != null && task.dueDate !== '') {
    return 'dueDate'
  }

  if (task.startDate != null && task.startDate !== '') {
    return 'startDate'
  }

  return null
}

/**
 * Timed occurrence for {@link BaseCalendar}, or null when the task has no schedulable date.
 * Date-only values land at local midnight and sit in the first 2-hour row.
 */
export function getTaskCalendarOccurrence(task: ResponseGetTaskRowType): BaseCalendarOccurrence | null {
  const field = resolveTaskCalendarDateField(task)
  if (field == null) {
    return null
  }

  const raw = task[field]
  if (raw == null || raw === '') {
    return null
  }

  const at = new Date(raw)
  if (Number.isNaN(at.getTime())) {
    return null
  }

  return {
    at,
    allDay: false,
  }
}

/**
 * Keeps tasks that appear on the grid. Optionally hides concluded work when no status filter is active.
 */
export function filterTaskCalendarRows(
  rows: readonly ResponseGetTaskRowType[],
  hideClosed: boolean,
): readonly ResponseGetTaskRowType[] {
  return rows.filter((task) => {
    if (getTaskCalendarOccurrence(task) == null) {
      return false
    }

    if (hideClosed && isTaskClosed(task.status)) {
      return false
    }

    return true
  })
}

type AppDictionary = ReturnType<typeof useAppDictionary>

/**
 * Day/week header count for tasks on that day. Hours wait for an estimate field on the API.
 */
export function formatTaskCalendarDaySummary(
  rows: readonly ResponseGetTaskRowType[],
  dictionary: AppDictionary,
): string {
  const count = String(rows.length)
  return dictionary(
    rows.length === 1 ? EnumAppDictionary.tsk.TASK_COUNT_ONE : EnumAppDictionary.tsk.TASK_COUNT_MANY,
    { count },
  )
}