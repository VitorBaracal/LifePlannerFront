import { EnumSprintPriority } from '@/shared/enums/app/modules/tsk/EnumSprintPriority'
import { EnumTaskStatus } from '@/shared/enums/app/modules/tsk/EnumTaskStatus'
import { diffLocalDays, parseTaskDate, resolveTaskDue, TaskDueKind } from '@/shared/utils/modules/tsk/task/resolveTaskDue'

/**
 * Created at: 22/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Facts for the line under a task title: the deadline while open, the completion once finished, and the start when it is set.
 */

export type TaskOutlookPart =
  | { readonly kind: 'due-none' }
  | { readonly kind: 'due-overdue'; readonly days: number }
  | { readonly kind: 'due-today' }
  | { readonly kind: 'due-tomorrow' }
  | { readonly kind: 'due-until'; readonly days: number }
  | { readonly kind: 'starts-today' }
  | { readonly kind: 'starts-in'; readonly days: number }
  | { readonly kind: 'running'; readonly days: number }
  | { readonly kind: 'completed-today' }
  | { readonly kind: 'completed-ago'; readonly days: number }
  | { readonly kind: 'completed-on-time' }
  | { readonly kind: 'completed-early'; readonly days: number }
  | { readonly kind: 'completed-late'; readonly days: number }
  | { readonly kind: 'priority-high' }
  | { readonly kind: 'priority-critical' }

export type TaskOutlookInput = {
  readonly status: string
  readonly priority: string
  readonly startDate: string | null
  readonly dueDate: string | null
  readonly completedAt: string | null
}

/**
 * Returns the facts worth saying under the title, in reading order.
 * A finished task reports the completion. An open task reports the start, when set, then the deadline.
 * High and critical appear only next to an overdue deadline.
 */
export function resolveTaskOutlook(task: TaskOutlookInput, now: Date): TaskOutlookPart[] {
  if (task.status === EnumTaskStatus.FINISHED) {
    return resolveFinishedOutlook(task, now)
  }

  if (task.status === EnumTaskStatus.CANCELLED) {
    return []
  }

  const parts: TaskOutlookPart[] = []
  const start = resolveStartPart(task.startDate, now)

  if (start != null) {
    parts.push(start)
  }

  const due = resolveTaskDue(task, now)

  if (due.kind === TaskDueKind.NONE) {
    parts.push({ kind: 'due-none' })
  } else if (due.kind === TaskDueKind.OVERDUE) {
    parts.push({ kind: 'due-overdue', days: due.days })
    if (task.priority === EnumSprintPriority.CRITICAL) {
      parts.push({ kind: 'priority-critical' })
    } else if (task.priority === EnumSprintPriority.HIGH) {
      parts.push({ kind: 'priority-high' })
    }
  } else if (due.kind === TaskDueKind.TODAY) {
    parts.push({ kind: 'due-today' })
  } else if (due.kind === TaskDueKind.TOMORROW) {
    parts.push({ kind: 'due-tomorrow' })
  } else {
    parts.push({ kind: 'due-until', days: due.days })
  }

  return parts
}

function resolveFinishedOutlook(task: TaskOutlookInput, now: Date): TaskOutlookPart[] {
  const completed = parseTaskDate(task.completedAt)

  if (completed == null) {
    return []
  }

  const due = parseTaskDate(task.dueDate)

  if (due != null) {
    const delta = diffLocalDays(due, completed)

    if (delta === 0) {
      return [{ kind: 'completed-on-time' }]
    }

    if (delta < 0) {
      return [{ kind: 'completed-early', days: -delta }]
    }

    return [{ kind: 'completed-late', days: delta }]
  }

  const ago = diffLocalDays(completed, now)

  if (ago <= 0) {
    return [{ kind: 'completed-today' }]
  }

  return [{ kind: 'completed-ago', days: ago }]
}

function resolveStartPart(startDate: string | null, now: Date): TaskOutlookPart | null {
  const start = parseTaskDate(startDate)

  if (start == null) {
    return null
  }

  const days = diffLocalDays(now, start)

  if (days > 0) {
    return { kind: 'starts-in', days }
  }

  if (days === 0) {
    return { kind: 'starts-today' }
  }

  return { kind: 'running', days: -days }
}
