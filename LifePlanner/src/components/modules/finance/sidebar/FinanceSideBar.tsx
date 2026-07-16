import { SideBar } from '@/components/core/navigation/sidebar/core/SideBar'
import type { SideBarProps } from '@/shared/mappers/entities/navigation/SideBarTypes'
import {
  mapSideBarNavItems,
  mapSideBarQuickActions,
} from '@/shared/mappers/entities/navigation/MapSideBarNavItems'
import { SIDEBAR_FINANCE_QUICK_ACTIONS_LIST } from '@/shared/enums/modules/finance/EnumSideBarFinanceQuickActionsRegistry'
import { SIDEBAR_FINANCE_NAV_LIST } from '@/shared/enums/modules/finance/EnumSideBarFinanceNavRegistry'
import { EnumModuleSystem } from '@/shared/enums/navigation/EnumModuleSystem'
import { getModuleDefinition } from '@/shared/navigation/ModuleRegistry'

/**
 * Created at: 13/07/2026
 * Author: Vitor Guimarães TI
 * Module: Finance
 * Description: Finance module sidebar configuration.
 */
export function FinanceSideBar() {
  const module = getModuleDefinition(EnumModuleSystem.FINANCE)

  const config: SideBarProps = {
    header: {
      title: module.shortLabel,
      icon: module.icon,
    },
    navItems: mapSideBarNavItems(SIDEBAR_FINANCE_NAV_LIST),
    quickActions: mapSideBarQuickActions(SIDEBAR_FINANCE_QUICK_ACTIONS_LIST),
  }

  return <SideBar {...config} />
}
