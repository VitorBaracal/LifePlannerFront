/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Description: Application route path constants.
 */
export const AppRoutes = {
  ROOT: '/',
  LOGIN: '/login',
  HOME: '/home',
  TASKS_DASHBOARD: '/tasks/dashboard',
  TASKS_SPRINTS: '/tasks/sprints',
  TASKS_SPRINT_DETAIL: '/tasks/sprints/:sprintId',
  TASKS_TASKS: '/tasks/tasks',
  TASKS_CALENDAR: '/tasks/calendar',
  TASKS_TASK_DETAIL: '/tasks/tasks/:taskId',
  FINANCE_OVERVIEW: '/finance/overview',
  TRAVEL_TRIPS: '/travel/trips',
} as const

export type AppRoute = (typeof AppRoutes)[keyof typeof AppRoutes]
