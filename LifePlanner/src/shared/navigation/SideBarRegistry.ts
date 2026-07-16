import type { ComponentType } from 'react'
import { FinanceSideBar } from '@/components/modules/finance/sidebar/FinanceSideBar'
import { TasksSideBar } from '@/components/modules/tasks/sidebar/TasksSideBar'
import { TravelSideBar } from '@/components/modules/travel/sidebar/TravelSideBar'
import {
  EnumModuleSystem,
  type ModuleSystemId,
} from '@/shared/enums/navigation/EnumModuleSystem'

/**
 * Created at: 13/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Maps each system module to its sidebar component.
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
