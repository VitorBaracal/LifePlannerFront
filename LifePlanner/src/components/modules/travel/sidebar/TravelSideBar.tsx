import { SideBar } from '@/components/core/navigation/sidebar/core/SideBar'
import type { SideBarProps } from '@/shared/mappers/entities/navigation/SideBarTypes'
import {
  mapSideBarNavItems,
  mapSideBarQuickActions,
} from '@/shared/mappers/entities/navigation/MapSideBarNavItems'
import { SIDEBAR_TRAVEL_QUICK_ACTIONS_LIST } from '@/shared/enums/modules/travel/EnumSideBarTravelQuickActionsRegistry'
import { SIDEBAR_TRAVEL_NAV_LIST } from '@/shared/enums/modules/travel/EnumSideBarTravelNavRegistry'
import { EnumModuleSystem } from '@/shared/enums/navigation/EnumModuleSystem'
import { getModuleDefinition } from '@/shared/navigation/ModuleRegistry'

/**
 * Created at: 13/07/2026
 * Author: Vitor Guimarães TI
 * Module: Travel
 * Description: Travel module sidebar configuration.
 */
export function TravelSideBar() {
  const module = getModuleDefinition(EnumModuleSystem.TRAVEL)

  const config: SideBarProps = {
    header: {
      title: module.shortLabel,
      icon: module.icon,
    },
    navItems: mapSideBarNavItems(SIDEBAR_TRAVEL_NAV_LIST),
    quickActions: mapSideBarQuickActions(SIDEBAR_TRAVEL_QUICK_ACTIONS_LIST),
  }

  return <SideBar {...config} />
}
