import { SideBar } from '@/components/core/navigation/sidebar/core/SideBar'
import type { SideBarProps } from '@/shared/types/app/core/SideBarTypes'
import {
  mapSideBarNavItems,
  mapSideBarQuickActions,
} from '@/shared/types/app/core/MapSideBarNavItems'
import { SIDEBAR_TASKS_QUICK_ACTIONS_LIST } from '@/shared/enums/app/modules/tsk/EnumSideBarTasksQuickActionsRegistry'
import { SIDEBAR_TASKS_NAV_LIST } from '@/shared/enums/app/modules/tsk/EnumSideBarTasksNavRegistry'
import { EnumModuleSystem } from '@/shared/enums/app/navigation/EnumModuleSystem'
import { getModuleDefinition } from '@/shared/enums/app/navigation/EnumModuleRegistry'

/**
 * Created at: 13/07/2026
 * Author: Vitor Guimarães TI
 * Module: Tasks
 * Description: Tasks module sidebar configuration.
 */
export function TasksSideBar() {
  const module = getModuleDefinition(EnumModuleSystem.TASKS)

  const config: SideBarProps = {
    header: {
      title: module.shortLabel,
      icon: module.icon,
    },
    navItems: mapSideBarNavItems(SIDEBAR_TASKS_NAV_LIST),
    quickActions: mapSideBarQuickActions(SIDEBAR_TASKS_QUICK_ACTIONS_LIST),
  }

  return <SideBar {...config} />
}
