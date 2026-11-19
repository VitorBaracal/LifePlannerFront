import { EnumSprintPriority } from '@/shared/enums/app/modules/tsk/EnumSprintPriority'
import { EnumSprintStatus } from '@/shared/enums/app/modules/tsk/EnumSprintStatus'
import { EnumSprintTableColumn } from '@/shared/enums/app/modules/tsk/EnumSprintTableColumnRegistry'
import type { BaseTableSortState } from '@/shared/types/app/components/structures/table/core/BaseTableTypes'
import type { ResponseGetSprintRowType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/types/ResponseGetSprintRowType'
import type { SprintProgress } from '@/shared/utils/modules/tsk/sprint/resolveSprintProgress'

/**
 * Created at: 18/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Orders the loaded sprint page by the toolbar sort menu.
 */

export const SprintSortColumn = {
  NAME: EnumSprintTableColumn.NAME,
  STATUS: EnumSprintTableColumn.STATUS,
  PERIOD: EnumSprintTableColumn.DUE_DATE,
  PROGRESS: 'progress',
  PRIORITY: EnumSprintTableColumn.PRIORITY,
  OVERDUE: 'overdue',
} as const

const STATUS_RANK: Record<string, number> = {
  [EnumSprintStatus.LAUNCHED]: 0,
  [EnumSprintStatus.IN_PROGRESS]: 1,
  [EnumSprintStatus.SUSPENDED]: 2,
  [EnumSprintStatus.FINISHED]: 3,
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

function compareNullableNumber(left: number | null, right: number | null): number {
  if (left == null && right == null) {
    return 0
  }

  if (left == null) {
    return 1
  }

  if (right == null) {
    return -1
  }

  return left - right
}

function readTimestamp(value: string | null): number | null {
  if (value == null || value === '') {
    return null
  }

  const time = new Date(value).getTime()
  return Number.isNaN(time) ? null : time
}

/**
 * Returns a new array ordered by the active sort. Missing progress counts as zero.
 */
export function sortSprintRows(
  rows: readonly ResponseGetSprintRowType[],
  sort: BaseTableSortState | null,
  progressById: ReadonlyMap<number, SprintProgress>,
): readonly ResponseGetSprintRowType[] {
  if (sort == null) {
    return rows
  }

  const direction = sort.direction === 'asc' ? 1 : -1
  const columnId = sort.columnId

  return [...rows].sort((left, right) => {
    let comparison = 0

    if (columnId === SprintSortColumn.STATUS) {
      comparison = (STATUS_RANK[left.status] ?? 99) - (STATUS_RANK[right.status] ?? 99)
    } else if (columnId === SprintSortColumn.PRIORITY) {
      comparison = (PRIORITY_RANK[left.priority] ?? 99) - (PRIORITY_RANK[right.priority] ?? 99)
    } else if (columnId === SprintSortColumn.PERIOD) {
      comparison = compareNullableNumber(readTimestamp(left.dueDate), readTimestamp(right.dueDate))
    } else if (columnId === SprintSortColumn.PROGRESS) {
      comparison =
        (progressById.get(left.id)?.percent ?? 0) - (progressById.get(right.id)?.percent ?? 0)
    } else if (columnId === SprintSortColumn.OVERDUE) {
      comparison =
        (progressById.get(left.id)?.overdue ?? 0) - (progressById.get(right.id)?.overdue ?? 0)
    } else if (columnId === SprintSortColumn.NAME) {
      comparison = compareText(left.name, right.name)
    } else {
      const leftValue = left[columnId as keyof ResponseGetSprintRowType]
      const rightValue = right[columnId as keyof ResponseGetSprintRowType]
      comparison = compareText(leftValue == null ? '' : String(leftValue), rightValue == null ? '' : String(rightValue))
    }

    if (comparison === 0) {
      return compareText(left.name, right.name)
    }

    return comparison * direction
  })
}
