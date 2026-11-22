import { AppRoutes } from '@/app/router/routes/AppRoutes'

/**
 * Created at: 22/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Path that opens one sprint's detail sheet on the sprints page.
 */

/**
 * Query key that names the sprint whose detail sheet opens on arrival.
 */
export const SPRINT_SCREEN_QUERY = 'sprint'

/**
 * Sprints page path that opens the sheet of `sprintId`. `lang` is added by {@link localizePath}.
 */
export function buildSprintScreenPath(sprintId: number): string {
  return `${AppRoutes.TASKS_SPRINTS}?${SPRINT_SCREEN_QUERY}=${sprintId}`
}
