import type { SideBarNavDefinition } from '@/shared/mappers/entities/navigation/SideBarNavDefinition'

/**
 * Created at: 15/07/2026
 * Author: Vitor Guimarães TI
 * Module: Tasks
 * Description: Sidebar quick-action identifiers for the Tasks module.
 */
export const EnumSideBarTasksQuickAction = {
  NEW_TASK: 'new-task',
  NEW_PROJECT: 'new-project',
  IMPORT_TASKS: 'import-tasks',
} as const

export type SideBarTasksQuickActionId =
  (typeof EnumSideBarTasksQuickAction)[keyof typeof EnumSideBarTasksQuickAction]

/**
 * Created at: 15/07/2026
 * Author: Vitor Guimarães TI
 * Module: Tasks
 * Description: Registry of Tasks sidebar quick actions (name, icon, navigate).
 */
export const EnumSideBarTasksQuickActionsRegistry: Record<
  SideBarTasksQuickActionId,
  SideBarNavDefinition
> = {
  [EnumSideBarTasksQuickAction.NEW_TASK]: {
    id: EnumSideBarTasksQuickAction.NEW_TASK,
    name: '+ Nova tarefa',
    icon: 'list',
    navigate: '/tasks/new',
    navigable: false,
  },
  [EnumSideBarTasksQuickAction.NEW_PROJECT]: {
    id: EnumSideBarTasksQuickAction.NEW_PROJECT,
    name: '+ Novo projeto',
    icon: 'folder',
    navigate: '/tasks/projects/new',
    navigable: false,
  },
  [EnumSideBarTasksQuickAction.IMPORT_TASKS]: {
    id: EnumSideBarTasksQuickAction.IMPORT_TASKS,
    name: 'Importar tarefas',
    icon: 'doc',
    navigate: '/tasks/import',
    navigable: false,
  },
}

export const SIDEBAR_TASKS_QUICK_ACTIONS_LIST: readonly SideBarNavDefinition[] = [
  EnumSideBarTasksQuickActionsRegistry[EnumSideBarTasksQuickAction.NEW_TASK],
  EnumSideBarTasksQuickActionsRegistry[EnumSideBarTasksQuickAction.NEW_PROJECT],
  EnumSideBarTasksQuickActionsRegistry[EnumSideBarTasksQuickAction.IMPORT_TASKS],
]
