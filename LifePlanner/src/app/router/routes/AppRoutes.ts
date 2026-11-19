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
  TASKS_MY_TASKS: '/tasks/my-tasks',
  FINANCE_OVERVIEW: '/finance/overview',
  TRAVEL_TRIPS: '/travel/trips',
} as const

export type AppRoute = (typeof AppRoutes)[keyof typeof AppRoutes]
