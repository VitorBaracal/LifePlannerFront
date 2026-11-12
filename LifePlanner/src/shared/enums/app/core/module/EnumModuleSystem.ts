import type { ComponentType } from 'react'
import { ListTodo, Plane, TrendingUp, type LucideIcon } from 'lucide-react'
import { AppRoutes } from '@/app/router/routes/AppRoutes'
import { FinanceSideBar } from '@/components/modules/fin/sidebar/FinanceSideBar'
import { TasksSideBar } from '@/components/modules/tsk/sidebar/TasksSideBar'
import { TravelSideBar } from '@/components/modules/trv/sidebar/TravelSideBar'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import type { ModuleSystemDefinition } from '@/shared/types/app/core/ModuleSystemDefinition'

/**
 * Created at: 07/07/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: System module identifiers, UI metadata, Lucide icons, and sidebar component registry.
 */

export const EnumModuleSystem = {
  TASKS: 'tasks',
  FINANCE: 'finance',
  TRAVEL: 'travel',
} as const

export type ModuleSystemId = (typeof EnumModuleSystem)[keyof typeof EnumModuleSystem]

/**
 * Registry of system modules with UI metadata and base navigation paths.
 */
export const MODULE_REGISTRY: Record<ModuleSystemId, ModuleSystemDefinition> = {
  [EnumModuleSystem.TASKS]: {
    id: EnumModuleSystem.TASKS,
    label: EnumAppDictionary.fnt.MODULE_TASKS_LABEL,
    shortLabel: EnumAppDictionary.fnt.MODULE_TASKS_SHORT,
    accentColor: '#2563eb',
    icon: 'tasks',
    basePath: AppRoutes.TASKS_DASHBOARD,
  },
  [EnumModuleSystem.FINANCE]: {
    id: EnumModuleSystem.FINANCE,
    label: EnumAppDictionary.fnt.MODULE_FINANCE_LABEL,
    shortLabel: EnumAppDictionary.fnt.MODULE_FINANCE_SHORT,
    accentColor: '#059669',
    icon: 'finance',
    basePath: AppRoutes.FINANCE_OVERVIEW,
  },
  [EnumModuleSystem.TRAVEL]: {
    id: EnumModuleSystem.TRAVEL,
    label: EnumAppDictionary.fnt.MODULE_TRAVEL_LABEL,
    shortLabel: EnumAppDictionary.fnt.MODULE_TRAVEL_SHORT,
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

/**
 * Registry of Lucide outline icons for system modules.
 */
export const MODULE_LUCIDE_ICON_REGISTRY: Record<ModuleSystemId, LucideIcon> = {
  [EnumModuleSystem.TASKS]: ListTodo,
  [EnumModuleSystem.FINANCE]: TrendingUp,
  [EnumModuleSystem.TRAVEL]: Plane,
}

/**
 * Returns the Lucide icon component registered for the given module id.
 */
export function getModuleLucideIcon(moduleId: ModuleSystemId): LucideIcon {
  return MODULE_LUCIDE_ICON_REGISTRY[moduleId]
}

/**
 * Maps each system module to its sidebar component.
 */
export const SIDEBAR_REGISTRY: Record<ModuleSystemId, ComponentType> = {
  [EnumModuleSystem.TASKS]: TasksSideBar,
  [EnumModuleSystem.FINANCE]: FinanceSideBar,
  [EnumModuleSystem.TRAVEL]: TravelSideBar,
}

/**
 * Returns the sidebar component registered for the given module id.
 */
export function getSideBarComponent(moduleId: ModuleSystemId): ComponentType {
  return SIDEBAR_REGISTRY[moduleId]
}
