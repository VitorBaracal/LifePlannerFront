import { AppRoutes } from '@/app/router/routes/AppRoutes'

/**
 * Created at: 16/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Path of one task's detail page.
 */

/**
 * Path of the detail page of `taskId`. `lang` is added by {@link localizePath}.
 */
export function buildTaskScreenPath(taskId: number): string {
  return AppRoutes.TASKS_TASK_DETAIL.replace(':taskId', String(taskId))
}
