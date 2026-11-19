import { EnumSprintPriority } from '@/shared/enums/app/modules/tsk/EnumSprintPriority'
import { EnumTaskStatus, type TaskStatus } from '@/shared/enums/app/modules/tsk/EnumTaskStatus'
import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'

/**
 * Created at: 17/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Groups one sprint's tasks by status and sorts each group.
 */

export const SprintTaskSort = {
  TITLE: 'title',
  DUE_DATE: 'dueDate',
  PRIORITY: 'priority',
} as const

export type SprintTaskSort = (typeof SprintTaskSort)[keyof typeof SprintTaskSort]

export type SprintTaskStatusGroup = {
  readonly status: string
  readonly tasks: readonly ResponseGetTaskRowType[]
}

const STATUS_ORDER: readonly string[] = [
  EnumTaskStatus.LAUNCHED,
  EnumTaskStatus.IN_PROGRESS,
  EnumTaskStatus.SUSPENDED,
  EnumTaskStatus.FINISHED,
  EnumTaskStatus.CANCELLED,
]

const PRIORITY_RANK: Readonly<Record<string, number>> = {
  [EnumSprintPriority.CRITICAL]: 0,
  [EnumSprintPriority.HIGH]: 1,
  [EnumSprintPriority.MEDIUM]: 2,
  [EnumSprintPriority.LOW]: 3,
}

function compareTasks(sort: SprintTaskSort, left: ResponseGetTaskRowType, right: ResponseGetTaskRowType): number {
  if (sort === SprintTaskSort.DUE_DATE) {
    if (left.dueDate == null && right.dueDate == null) {
      return left.title.localeCompare(right.title)
    }

    if (left.dueDate == null) {
      return 1
    }

    if (right.dueDate == null) {
      return -1
    }

    return left.dueDate.localeCompare(right.dueDate) || left.title.localeCompare(right.title)
  }

  if (sort === SprintTaskSort.PRIORITY) {
    const leftRank = PRIORITY_RANK[left.priority] ?? Number.MAX_SAFE_INTEGER
    const rightRank = PRIORITY_RANK[right.priority] ?? Number.MAX_SAFE_INTEGER

    return leftRank - rightRank || left.title.localeCompare(right.title)
  }

  return left.title.localeCompare(right.title, undefined, { sensitivity: 'base' })
}

/**
 * Status groups that contain at least one task, in board order, each sorted.
 */
export function groupSprintTasks(
  tasks: readonly ResponseGetTaskRowType[],
  sort: SprintTaskSort,
): readonly SprintTaskStatusGroup[] {
  const grouped = new Map<string, ResponseGetTaskRowType[]>()

  tasks.forEach((task) => {
    const current = grouped.get(task.status) ?? []
    current.push(task)
    grouped.set(task.status, current)
  })

  const known = STATUS_ORDER.filter((status) => grouped.has(status))
  const extra = [...grouped.keys()].filter((status) => !STATUS_ORDER.includes(status as TaskStatus))

  return [...known, ...extra].map((status) => ({
    status,
    tasks: [...(grouped.get(status) ?? [])].sort((left, right) => compareTasks(sort, left, right)),
  }))
}
