import { isTaskClosed } from '@/shared/enums/app/modules/tsk/EnumTaskStatus'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Relative deadline of a task: overdue, today, tomorrow, within a week, or later.
 */

export const TaskDueKind = {
  NONE: 'none',
  CLOSED: 'closed',
  OVERDUE: 'overdue',
  TODAY: 'today',
  TOMORROW: 'tomorrow',
  SOON: 'soon',
  LATER: 'later',
} as const

export type TaskDueKindId = (typeof TaskDueKind)[keyof typeof TaskDueKind]

export type TaskDue = {
  readonly kind: TaskDueKindId
  readonly days: number
  readonly date: Date | null
}

const DAY_MS = 86_400_000
const SOON_DAYS = 7

/**
 * Midnight of the local day that holds `date`.
 */
export function startOfLocalDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

/**
 * Parses an API timestamp. Returns null when empty or invalid.
 */
export function parseTaskDate(value: string | null | undefined): Date | null {
  if (value == null || value === '') {
    return null
  }

  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? null : date
}

/**
 * Whole local days from `from` to `to`. Negative when `to` is earlier.
 */
export function diffLocalDays(from: Date, to: Date): number {
  return Math.round((startOfLocalDay(to).getTime() - startOfLocalDay(from).getTime()) / DAY_MS)
}

/**
 * Resolves the deadline bucket. A finished or cancelled task is never overdue.
 */
export function resolveTaskDue(
  task: { readonly status: string; readonly dueDate: string | null },
  now: Date,
): TaskDue {
  const date = parseTaskDate(task.dueDate)

  if (date == null) {
    return { kind: TaskDueKind.NONE, days: 0, date: null }
  }

  const days = diffLocalDays(now, date)

  if (isTaskClosed(task.status)) {
    return { kind: TaskDueKind.CLOSED, days, date }
  }

  if (days < 0) {
    return { kind: TaskDueKind.OVERDUE, days: -days, date }
  }

  if (days === 0) {
    return { kind: TaskDueKind.TODAY, days, date }
  }

  if (days === 1) {
    return { kind: TaskDueKind.TOMORROW, days, date }
  }

  return { kind: days <= SOON_DAYS ? TaskDueKind.SOON : TaskDueKind.LATER, days, date }
}
