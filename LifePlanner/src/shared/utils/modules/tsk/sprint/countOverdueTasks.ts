import { EnumTaskStatus } from '@/shared/enums/app/modules/tsk/EnumTaskStatus'
import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'

/**
 * Created at: 18/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Counts tasks past their due date that are not finished or cancelled.
 */

/**
 * True when the task has a due date in the past and is still open.
 */
export function isTaskOverdue(task: ResponseGetTaskRowType, now: Date = new Date()): boolean {
  if (task.dueDate == null || task.dueDate === '') {
    return false
  }

  if (task.status === EnumTaskStatus.FINISHED || task.status === EnumTaskStatus.CANCELLED) {
    return false
  }

  const due = new Date(task.dueDate)

  return !Number.isNaN(due.getTime()) && due.getTime() < now.getTime()
}

/**
 * Groups overdue tasks by sprint id. A task without a due date is not overdue.
 */
export function countOverdueTasks(
  tasks: readonly ResponseGetTaskRowType[],
  now: Date = new Date(),
): ReadonlyMap<number, number> {
  const counts = new Map<number, number>()

  for (const task of tasks) {
    if (!isTaskOverdue(task, now)) {
      continue
    }

    counts.set(task.sprint, (counts.get(task.sprint) ?? 0) + 1)
  }

  return counts
}
