import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'
import { parseTaskDate } from '@/shared/utils/modules/tsk/task/resolveTaskDue'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Activity entries of a task, built from the timestamps the API stores.
 */

export const TaskActivityKind = {
  CREATED: 'created',
  UPDATED: 'updated',
  COMPLETED: 'completed',
} as const

export type TaskActivityKind = (typeof TaskActivityKind)[keyof typeof TaskActivityKind]

export type TaskActivityEntry = {
  readonly kind: TaskActivityKind
  readonly at: Date
}

const SAME_MOMENT_MS = 60_000

function isSameMoment(left: Date, right: Date | null): boolean {
  return right != null && Math.abs(left.getTime() - right.getTime()) < SAME_MOMENT_MS
}

/**
 * Newest first. The last update is left out when it matches the creation or the completion,
 * because that write is already one of those entries.
 */
export function buildTaskActivity(task: ResponseGetTaskRowType): readonly TaskActivityEntry[] {
  const createdAt = parseTaskDate(task.createdAt)
  const completedAt = parseTaskDate(task.completedAt)
  const updatedAt = parseTaskDate(task.updatedAt)
  const entries: TaskActivityEntry[] = []

  if (createdAt != null) {
    entries.push({ kind: TaskActivityKind.CREATED, at: createdAt })
  }

  if (completedAt != null) {
    entries.push({ kind: TaskActivityKind.COMPLETED, at: completedAt })
  }

  if (updatedAt != null && !isSameMoment(updatedAt, createdAt) && !isSameMoment(updatedAt, completedAt)) {
    entries.push({ kind: TaskActivityKind.UPDATED, at: updatedAt })
  }

  return entries.sort((left, right) => right.at.getTime() - left.at.getTime())
}
