import { AppRoutes } from '@/app/router/routes/AppRoutes'

/**
 * Created at: 16/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Query that opens My Tasks on one task.
 */

export const TASK_SCREEN_QUERY = 'task'

/**
 * Path of the tasks screen focused on `taskId`. `lang` is added by {@link localizePath}.
 */
export function buildTaskScreenPath(taskId: number): string {
  return `${AppRoutes.TASKS_MY_TASKS}?${TASK_SCREEN_QUERY}=${taskId}`
}
