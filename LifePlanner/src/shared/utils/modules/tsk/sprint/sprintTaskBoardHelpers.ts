import { getSprintPriorityList } from '@/shared/enums/app/modules/tsk/EnumSprintPriority'
import { getTaskStatusList } from '@/shared/enums/app/modules/tsk/EnumTaskStatus'
import { normalizeBaseTableFieldToken } from '@/shared/utils/components/structures/table/core/baseTableFieldBadgeHelpers'

/**
 * Created at: 23/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Sort order for sprint task list groups. Status and priority keep their catalog order.
 */

export const SPRINT_TASK_GROUP_STATUS = 'status'
export const SPRINT_TASK_GROUP_PRIORITY = 'priority'

/**
 * Returns the group-key order for a sprint task list field.
 */
export function sprintTaskGroupSortOrder(columnId: string): readonly string[] {
  if (columnId === SPRINT_TASK_GROUP_STATUS) {
    return getTaskStatusList().map((status) => normalizeBaseTableFieldToken(status.id))
  }

  if (columnId === SPRINT_TASK_GROUP_PRIORITY) {
    return getSprintPriorityList().map((priority) => normalizeBaseTableFieldToken(priority.id))
  }

  return []
}
