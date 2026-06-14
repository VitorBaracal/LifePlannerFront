/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Description: Application route path constants.
 */
export const AppRoutes = {
  ROOT: '/',
  LOGIN: '/login',
  HOME: '/home',
} as const

export type AppRoute = (typeof AppRoutes)[keyof typeof AppRoutes]
