import { AppRoutes } from '@/app/router/routes/AppRoutes'

/**
 * Created at: 22/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Path of one sprint's detail page.
 */

/**
 * Path of the detail page of `sprintId`. `lang` is added by {@link localizePath}.
 */
export function buildSprintScreenPath(sprintId: number): string {
  return AppRoutes.TASKS_SPRINT_DETAIL.replace(':sprintId', String(sprintId))
}
