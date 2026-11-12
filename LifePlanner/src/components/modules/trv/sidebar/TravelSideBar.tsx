import { SideBar } from '@/components/modules/fnt/navigation/sidebar/core/SideBar'
import type { SideBarProps } from '@/shared/types/app/core/SideBarTypes'
import {
  mapSideBarNavItems,
  mapSideBarQuickActions,
} from '@/shared/types/app/core/MapSideBarNavItems'
import { SIDEBAR_TRAVEL_QUICK_ACTIONS_LIST } from '@/shared/enums/app/modules/trv/EnumSideBarTravelQuickActionsRegistry'
import { SIDEBAR_TRAVEL_NAV_LIST } from '@/shared/enums/app/modules/trv/EnumSideBarTravelNavRegistry'
import {
  EnumModuleSystem,
  getModuleDefinition,
} from '@/shared/enums/app/core/module/EnumModuleSystem'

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
