import { EnumSprintPriority, type SprintPriority } from '@/shared/enums/app/modules/tsk/EnumSprintPriority'
import {
  EnumTaskStatus,
  getTaskStatusList,
  isTaskClosed,
  type TaskStatus,
} from '@/shared/enums/app/modules/tsk/EnumTaskStatus'
import type { TaskDashboardRangeDefinition } from '@/shared/enums/app/modules/tsk/EnumTaskDashboardRange'
import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'
import {
  TaskDueKind,
  diffLocalDays,
  parseTaskDate,
  resolveTaskDue,
  startOfLocalDay,
} from '@/shared/utils/modules/tsk/task/resolveTaskDue'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Aggregates loaded tasks into the dashboard numbers: KPIs, trend buckets, mixes, and the day lists.
 */

export type TaskDashboardBucket = {
  readonly start: Date
  readonly end: Date
  readonly completed: number
  readonly created: number
}

export type TaskDashboardSprintLoad = {
  readonly sprint: number
  readonly open: number
  readonly finished: number
}

export type TaskDashboard = {
  readonly open: number
  readonly inProgress: number
  readonly dueToday: number
  readonly dueTodayUrgent: number
  readonly overdue: number
  readonly oldestOverdueDays: number
  readonly completedInRange: number
  readonly completedPreviousRange: number
  readonly createdInRange: number
  readonly completionRate: number
  readonly buckets: readonly TaskDashboardBucket[]
  readonly openByPriority: ReadonlyMap<SprintPriority, number>
  readonly byStatus: ReadonlyMap<TaskStatus, number>
  readonly sprintLoad: readonly TaskDashboardSprintLoad[]
  readonly todayTasks: readonly ResponseGetTaskRowType[]
  readonly overdueTasks: readonly ResponseGetTaskRowType[]
}

const DAY_MS = 86_400_000
const SPRINT_LOAD_LIMIT = 6

const PRIORITY_RANK: Record<string, number> = {
  [EnumSprintPriority.CRITICAL]: 0,
  [EnumSprintPriority.HIGH]: 1,
  [EnumSprintPriority.MEDIUM]: 2,
  [EnumSprintPriority.LOW]: 3,
}

function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)
}

function isInside(value: string | null, start: Date, endExclusive: Date): boolean {
  const date = parseTaskDate(value)
  return date != null && date >= start && date < endExclusive
}

function byUrgency(left: ResponseGetTaskRowType, right: ResponseGetTaskRowType): number {
  const closed = Number(isTaskClosed(left.status)) - Number(isTaskClosed(right.status))

  if (closed !== 0) {
    return closed
  }

  const priority = (PRIORITY_RANK[left.priority] ?? 9) - (PRIORITY_RANK[right.priority] ?? 9)

  if (priority !== 0) {
    return priority
  }

  return (parseTaskDate(left.dueDate)?.getTime() ?? 0) - (parseTaskDate(right.dueDate)?.getTime() ?? 0)
}

/**
 * Builds the dashboard for the period that ends today. The previous period has the same length.
 */
export function buildTaskDashboard(
  tasks: readonly ResponseGetTaskRowType[],
  range: TaskDashboardRangeDefinition,
  now: Date,
): TaskDashboard {
  const tomorrow = addDays(startOfLocalDay(now), 1)
  const spanDays = range.bucketDays * range.bucketCount
  const rangeStart = addDays(tomorrow, -spanDays)
  const previousStart = addDays(rangeStart, -spanDays)

  const buckets: TaskDashboardBucket[] = Array.from({ length: range.bucketCount }, (_, index) => {
    const start = addDays(rangeStart, index * range.bucketDays)
    const endExclusive = addDays(start, range.bucketDays)

    return {
      start,
      end: new Date(endExclusive.getTime() - DAY_MS),
      completed: tasks.filter((task) => isInside(task.completedAt, start, endExclusive)).length,
      created: tasks.filter((task) => isInside(task.createdAt, start, endExclusive)).length,
    }
  })

  const openTasks = tasks.filter((task) => !isTaskClosed(task.status))
  const todayTasks: ResponseGetTaskRowType[] = []
  const overdueTasks: ResponseGetTaskRowType[] = []
  let oldestOverdueDays = 0

  for (const task of tasks) {
    const due = resolveTaskDue(task, now)
    const dueDate = parseTaskDate(task.dueDate)

    if (due.kind === TaskDueKind.OVERDUE) {
      overdueTasks.push(task)
      oldestOverdueDays = Math.max(oldestOverdueDays, due.days)
    } else if (dueDate != null && diffLocalDays(now, dueDate) === 0) {
      todayTasks.push(task)
    }
  }

  const openByPriority = new Map<SprintPriority, number>([
    [EnumSprintPriority.CRITICAL, 0],
    [EnumSprintPriority.HIGH, 0],
    [EnumSprintPriority.MEDIUM, 0],
    [EnumSprintPriority.LOW, 0],
  ])

  for (const task of openTasks) {
    const key = task.priority as SprintPriority

    if (openByPriority.has(key)) {
      openByPriority.set(key, (openByPriority.get(key) ?? 0) + 1)
    }
  }

  const byStatus = new Map<TaskStatus, number>(getTaskStatusList().map((status) => [status.id, 0]))

  for (const task of tasks) {
    const key = task.status as TaskStatus

    if (byStatus.has(key)) {
      byStatus.set(key, (byStatus.get(key) ?? 0) + 1)
    }
  }

  const loadBySprint = new Map<number, { open: number; finished: number }>()

  for (const task of tasks) {
    if (task.status === EnumTaskStatus.CANCELLED) {
      continue
    }

    const load = loadBySprint.get(task.sprint) ?? { open: 0, finished: 0 }

    if (task.status === EnumTaskStatus.FINISHED) {
      load.finished += 1
    } else {
      load.open += 1
    }

    loadBySprint.set(task.sprint, load)
  }

  const sprintLoad = [...loadBySprint.entries()]
    .map(([sprint, load]) => ({ sprint, ...load }))
    .filter((load) => load.open > 0)
    .sort((left, right) => right.open - left.open || right.finished - left.finished)
    .slice(0, SPRINT_LOAD_LIMIT)

  const completedInRange = buckets.reduce((total, bucket) => total + bucket.completed, 0)
  const createdInRange = buckets.reduce((total, bucket) => total + bucket.created, 0)
  const dueInRange = tasks.filter(
    (task) => isInside(task.dueDate, rangeStart, tomorrow) && task.status !== EnumTaskStatus.CANCELLED,
  )
  const dueInRangeDone = dueInRange.filter((task) => task.status === EnumTaskStatus.FINISHED).length

  return {
    open: openTasks.length,
    inProgress: openTasks.filter((task) => task.status === EnumTaskStatus.IN_PROGRESS).length,
    dueToday: todayTasks.filter((task) => !isTaskClosed(task.status)).length,
    dueTodayUrgent: todayTasks.filter(
      (task) =>
        !isTaskClosed(task.status) &&
        (task.priority === EnumSprintPriority.HIGH || task.priority === EnumSprintPriority.CRITICAL),
    ).length,
    overdue: overdueTasks.length,
    oldestOverdueDays,
    completedInRange,
    completedPreviousRange: tasks.filter((task) => isInside(task.completedAt, previousStart, rangeStart)).length,
    createdInRange,
    completionRate: dueInRange.length === 0 ? 0 : Math.round((dueInRangeDone / dueInRange.length) * 100),
    buckets,
    openByPriority,
    byStatus,
    sprintLoad,
    todayTasks: todayTasks.sort(byUrgency),
    overdueTasks: overdueTasks.sort(
      (left, right) =>
        (parseTaskDate(left.dueDate)?.getTime() ?? 0) - (parseTaskDate(right.dueDate)?.getTime() ?? 0),
    ),
  }
}
