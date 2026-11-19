import { AppRoutes } from '@/app/router/routes/AppRoutes'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import type { SideBarNavDefinition } from '@/shared/types/app/core/SideBarNavDefinition'

/**
 * Created at: 14/07/2026
 * Author: Vitor Guimarães TI
 * Module: Tasks
 * Description: Sidebar navigation item identifiers for the Tasks module.
 */
export const EnumSideBarTasksNav = {
  DASHBOARD: 'dashboard',
  SPRINTS: 'sprints',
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
    name: EnumAppDictionary.tsk.NAV_DASHBOARD,
    icon: 'dashboard',
    navigate: AppRoutes.TASKS_DASHBOARD,
    navigable: true,
  },
  [EnumSideBarTasksNav.SPRINTS]: {
    id: EnumSideBarTasksNav.SPRINTS,
    name: EnumAppDictionary.tsk.NAV_SPRINTS,
    icon: 'sprint',
    navigate: AppRoutes.TASKS_SPRINTS,
    navigable: true,
  },
  [EnumSideBarTasksNav.MY_TASKS]: {
    id: EnumSideBarTasksNav.MY_TASKS,
    name: EnumAppDictionary.tsk.NAV_MY_TASKS,
    icon: 'list',
    navigate: AppRoutes.TASKS_MY_TASKS,
    navigable: true,
  },
  [EnumSideBarTasksNav.PROJECTS]: {
    id: EnumSideBarTasksNav.PROJECTS,
    name: EnumAppDictionary.tsk.NAV_PROJECTS,
    icon: 'folder',
    navigate: '/tasks/projects',
    navigable: false,
  },
  [EnumSideBarTasksNav.CALENDAR]: {
    id: EnumSideBarTasksNav.CALENDAR,
    name: EnumAppDictionary.tsk.NAV_CALENDAR,
    icon: 'calendar',
    navigate: '/tasks/calendar',
    navigable: false,
  },
  [EnumSideBarTasksNav.GOALS]: {
    id: EnumSideBarTasksNav.GOALS,
    name: EnumAppDictionary.tsk.NAV_GOALS,
    icon: 'target',
    navigate: '/tasks/goals',
    navigable: false,
  },
  [EnumSideBarTasksNav.TEMPLATES]: {
    id: EnumSideBarTasksNav.TEMPLATES,
    name: EnumAppDictionary.tsk.NAV_TEMPLATES,
    icon: 'template',
    navigate: '/tasks/templates',
    navigable: false,
  },
}

export const SIDEBAR_TASKS_NAV_LIST: readonly SideBarNavDefinition[] = [
  EnumSideBarTasksNavRegistry[EnumSideBarTasksNav.DASHBOARD],
  EnumSideBarTasksNavRegistry[EnumSideBarTasksNav.SPRINTS],
  EnumSideBarTasksNavRegistry[EnumSideBarTasksNav.MY_TASKS],
  EnumSideBarTasksNavRegistry[EnumSideBarTasksNav.PROJECTS],
  EnumSideBarTasksNavRegistry[EnumSideBarTasksNav.CALENDAR],
  EnumSideBarTasksNavRegistry[EnumSideBarTasksNav.GOALS],
  EnumSideBarTasksNavRegistry[EnumSideBarTasksNav.TEMPLATES],
]
