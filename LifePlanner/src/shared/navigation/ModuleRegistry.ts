import { AppRoutes } from '@/app/router/routes/AppRoutes'

import {

  EnumModuleSystem,

  type ModuleSystemId,

} from '@/shared/enums/navigation/EnumModuleSystem'

import type { ModuleSystemDefinition } from '@/shared/mappers/entities/navigation/ModuleSystemDefinition'



/**

 * Created at: 07/07/2026

 * Author: Vitor Guimarães TI

 * Module: Navigation

 * Description: Registry of system modules with UI metadata and base navigation paths.

 */

export const MODULE_REGISTRY: Record<ModuleSystemId, ModuleSystemDefinition> = {

  [EnumModuleSystem.TASKS]: {

    id: EnumModuleSystem.TASKS,

    label: 'Task Manager',

    shortLabel: 'Tasks',

    accentColor: '#2563eb',

    icon: 'tasks',

    basePath: AppRoutes.TASKS_DASHBOARD,

  },

  [EnumModuleSystem.FINANCE]: {

    id: EnumModuleSystem.FINANCE,

    label: 'Finance',

    shortLabel: 'Finance',

    accentColor: '#059669',

    icon: 'finance',

    basePath: AppRoutes.FINANCE_OVERVIEW,

  },

  [EnumModuleSystem.TRAVEL]: {

    id: EnumModuleSystem.TRAVEL,

    label: 'Travel',

    shortLabel: 'Travel',

    accentColor: '#7c3aed',

    icon: 'travel',

    basePath: AppRoutes.TRAVEL_TRIPS,

  },

}



export const MODULE_LIST: readonly ModuleSystemDefinition[] = [

  MODULE_REGISTRY[EnumModuleSystem.TASKS],

  MODULE_REGISTRY[EnumModuleSystem.FINANCE],

  MODULE_REGISTRY[EnumModuleSystem.TRAVEL],

]



/**

 * Returns the module definition for the given id.

 */

export function getModuleDefinition(

  moduleId: ModuleSystemId,

): ModuleSystemDefinition {

  return MODULE_REGISTRY[moduleId]

}

