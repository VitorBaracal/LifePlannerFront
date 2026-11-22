import { EnumSprintStatus } from '@/shared/enums/app/modules/tsk/EnumSprintStatus'
import type { ResponseGetSprintRowType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/types/ResponseGetSprintRowType'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Orders and filters the sprints offered when a task picks its sprint.
 */

const STATUS_ORDER: Record<string, number> = {
  [EnumSprintStatus.IN_PROGRESS]: 0,
  [EnumSprintStatus.LAUNCHED]: 1,
  [EnumSprintStatus.SUSPENDED]: 2,
  [EnumSprintStatus.FINISHED]: 3,
}

function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

/**
 * Returns the sprints a task can pick: in progress first, then launched, then suspended.
 * Inside a status the nearest due date comes first. Finished sprints are dropped unless asked.
 */
export function resolveTaskSprintChoices(
  sprints: readonly ResponseGetSprintRowType[],
  query: string,
  includeFinished = false,
): ResponseGetSprintRowType[] {
  const needle = normalize(query)

  return sprints
    .filter((sprint) => includeFinished || sprint.status !== EnumSprintStatus.FINISHED)
    .filter((sprint) => needle === '' || normalize(sprint.name).includes(needle))
    .sort((left, right) => {
      const byStatus = (STATUS_ORDER[left.status] ?? 9) - (STATUS_ORDER[right.status] ?? 9)

      if (byStatus !== 0) {
        return byStatus
      }

      const leftDue = left.dueDate == null ? Number.POSITIVE_INFINITY : Date.parse(left.dueDate)
      const rightDue = right.dueDate == null ? Number.POSITIVE_INFINITY : Date.parse(right.dueDate)

      if (leftDue !== rightDue) {
        return leftDue < rightDue ? -1 : 1
      }

      return left.name.localeCompare(right.name)
    })
}
