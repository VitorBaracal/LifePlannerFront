import { EnumSprintPriority } from '@/shared/enums/app/modules/tsk/EnumSprintPriority'
import { EnumTaskStatus } from '@/shared/enums/app/modules/tsk/EnumTaskStatus'
import { EnumTaskTableColumn } from '@/shared/enums/app/modules/tsk/EnumTaskTableColumnRegistry'
import type { BaseTableSortState } from '@/shared/types/app/components/structures/table/core/BaseTableTypes'
import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'
import { parseTaskDate } from '@/shared/utils/modules/tsk/task/resolveTaskDue'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Orders the loaded task page by the toolbar sort menu.
 */

export const TaskSortColumn = {
  TITLE: EnumTaskTableColumn.TITLE,
  STATUS: EnumTaskTableColumn.STATUS,
  PRIORITY: EnumTaskTableColumn.PRIORITY,
  DUE_DATE: EnumTaskTableColumn.DUE_DATE,
  SPRINT: EnumTaskTableColumn.SPRINT,
  CREATED_AT: EnumTaskTableColumn.CREATED_AT,
} as const

const STATUS_RANK: Record<string, number> = {
  [EnumTaskStatus.LAUNCHED]: 0,
  [EnumTaskStatus.IN_PROGRESS]: 1,
  [EnumTaskStatus.SUSPENDED]: 2,
  [EnumTaskStatus.FINISHED]: 3,
  [EnumTaskStatus.CANCELLED]: 4,
}

const PRIORITY_RANK: Record<string, number> = {
  [EnumSprintPriority.LOW]: 0,
  [EnumSprintPriority.MEDIUM]: 1,
  [EnumSprintPriority.HIGH]: 2,
  [EnumSprintPriority.CRITICAL]: 3,
}

function compareText(left: string, right: string): number {
  return left.localeCompare(right, undefined, { numeric: true, sensitivity: 'base' })
}

function compareTime(left: string | null, right: string | null): number {
  const leftTime = parseTaskDate(left)?.getTime() ?? null
  const rightTime = parseTaskDate(right)?.getTime() ?? null

  if (leftTime == null && rightTime == null) {
    return 0
  }

  if (leftTime == null) {
    return 1
  }

  if (rightTime == null) {
    return -1
  }

  return leftTime - rightTime
}

/**
 * Returns a new array ordered by the active sort. A task without a date goes last.
 */
export function sortTaskRows(
  rows: readonly ResponseGetTaskRowType[],
  sort: BaseTableSortState | null,
  sprintNames: ReadonlyMap<number, string>,
): readonly ResponseGetTaskRowType[] {
  if (sort == null) {
    return rows
  }

  const direction = sort.direction === 'asc' ? 1 : -1
  const columnId = sort.columnId

  return [...rows].sort((left, right) => {
    let comparison: number

    if (columnId === TaskSortColumn.STATUS) {
      comparison = (STATUS_RANK[left.status] ?? 99) - (STATUS_RANK[right.status] ?? 99)
    } else if (columnId === TaskSortColumn.PRIORITY) {
      comparison = (PRIORITY_RANK[left.priority] ?? 99) - (PRIORITY_RANK[right.priority] ?? 99)
    } else if (columnId === TaskSortColumn.DUE_DATE) {
      comparison = compareTime(left.dueDate, right.dueDate)
    } else if (columnId === TaskSortColumn.CREATED_AT) {
      comparison = compareTime(left.createdAt, right.createdAt)
    } else if (columnId === TaskSortColumn.SPRINT) {
      comparison = compareText(sprintNames.get(left.sprint) ?? '', sprintNames.get(right.sprint) ?? '')
    } else {
      comparison = compareText(left.title, right.title)
    }

    if (comparison === 0) {
      return compareText(left.title, right.title)
    }

    return comparison * direction
  })
}
