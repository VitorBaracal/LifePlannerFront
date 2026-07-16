import { AppRoutes } from '@/app/router/routes/AppRoutes'
import type { SideBarNavDefinition } from '@/shared/mappers/entities/navigation/SideBarNavDefinition'

/**
 * Created at: 14/07/2026
 * Author: Vitor Guimarães TI
 * Module: Tasks
 * Description: Sidebar navigation item identifiers for the Tasks module.
 */
export const EnumSideBarTasksNav = {
  DASHBOARD: 'dashboard',
  MY_TASKS: 'my-tasks',
  PROJECTS: 'projects',
  CALENDAR: 'calendar',
  GOALS: 'goals',
  TEMPLATES: 'templates',
} as const

export type SideBarTasksNavId =
  (typeof EnumSideBarTasksNav)[keyof typeof EnumSideBarTasksNav]

/**
 * Created at: 14/07/2026
 * Author: Vitor Guimarães TI
 * Module: Tasks
 * Description: Registry of Tasks sidebar nav entries (name, icon, navigate).
 */
export const EnumSideBarTasksNavRegistry: Record<
  SideBarTasksNavId,
  SideBarNavDefinition
> = {
  [EnumSideBarTasksNav.DASHBOARD]: {
    id: EnumSideBarTasksNav.DASHBOARD,
    name: 'Dashboard',
    icon: 'dashboard',
    navigate: AppRoutes.TASKS_DASHBOARD,
    navigable: true,
  },
  [EnumSideBarTasksNav.MY_TASKS]: {
    id: EnumSideBarTasksNav.MY_TASKS,
    name: 'My Tasks',
    icon: 'list',
    navigate: '/tasks/my-tasks',
    navigable: false,
  },
  [EnumSideBarTasksNav.PROJECTS]: {
    id: EnumSideBarTasksNav.PROJECTS,
    name: 'Projects',
    icon: 'folder',
    navigate: '/tasks/projects',
    navigable: false,
  },
  [EnumSideBarTasksNav.CALENDAR]: {
    id: EnumSideBarTasksNav.CALENDAR,
    name: 'Calendar',
    icon: 'calendar',
    navigate: '/tasks/calendar',
    navigable: false,
  },
  [EnumSideBarTasksNav.GOALS]: {
    id: EnumSideBarTasksNav.GOALS,
    name: 'Goals',
    icon: 'target',
    navigate: '/tasks/goals',
    navigable: false,
  },
  [EnumSideBarTasksNav.TEMPLATES]: {
    id: EnumSideBarTasksNav.TEMPLATES,
    name: 'Templates',
    icon: 'template',
    navigate: '/tasks/templates',
    navigable: false,
  },
}

export const SIDEBAR_TASKS_NAV_LIST: readonly SideBarNavDefinition[] = [
  EnumSideBarTasksNavRegistry[EnumSideBarTasksNav.DASHBOARD],
  EnumSideBarTasksNavRegistry[EnumSideBarTasksNav.MY_TASKS],
  EnumSideBarTasksNavRegistry[EnumSideBarTasksNav.PROJECTS],
  EnumSideBarTasksNavRegistry[EnumSideBarTasksNav.CALENDAR],
  EnumSideBarTasksNavRegistry[EnumSideBarTasksNav.GOALS],
  EnumSideBarTasksNavRegistry[EnumSideBarTasksNav.TEMPLATES],
]
