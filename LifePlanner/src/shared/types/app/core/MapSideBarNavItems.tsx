import type { ComponentType, ReactElement } from 'react'
import {
  NavIconBooking,
  NavIconCalendar,
  NavIconCard,
  NavIconChart,
  NavIconDashboard,
  NavIconDoc,
  NavIconFolder,
  NavIconHotel,
  NavIconList,
  NavIconPack,
  NavIconPlane,
  NavIconPreferences,
  NavIconSprint,
  NavIconTag,
  NavIconTarget,
  NavIconTemplate,
  NavIconTransfer,
  NavIconTrash,
  NavIconWallet,
} from '@/components/core/icons/SideBarNavIcons'
import type {
  SideBarNavDefinition,
  SideBarNavIconKey,
} from '@/shared/types/app/core/SideBarNavDefinition'
import type { SideBarNavItem, SideBarQuickAction } from '@/shared/types/app/core/SideBarTypes'

const SIDEBAR_NAV_ICONS: Record<SideBarNavIconKey, ComponentType> = {
  dashboard: NavIconDashboard,
  sprint: NavIconSprint,
  list: NavIconList,
  folder: NavIconFolder,
  calendar: NavIconCalendar,
  tag: NavIconTag,
  target: NavIconTarget,
  template: NavIconTemplate,
  wallet: NavIconWallet,
  transfer: NavIconTransfer,
  card: NavIconCard,
  chart: NavIconChart,
  plane: NavIconPlane,
  booking: NavIconBooking,
  hotel: NavIconHotel,
  doc: NavIconDoc,
  pack: NavIconPack,
  preferences: NavIconPreferences,
  trash: NavIconTrash,
}

/**
 * Created at: 14/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Maps sidebar nav registry definitions to SideBar nav item props.
 */
export function mapSideBarNavItems(
  definitions: readonly SideBarNavDefinition[],
): SideBarNavItem[] {
  return definitions.map((entry) => {
    const Icon = SIDEBAR_NAV_ICONS[entry.icon]
    return {
      id: entry.id,
      label: entry.name,
      to: entry.navigate,
      icon: (<Icon />) as ReactElement,
      navigable: entry.navigable,
    }
  })
}

/**
 * Maps sidebar quick-action registry definitions to SideBar quick action props.
 */
export function mapSideBarQuickActions(
  definitions: readonly SideBarNavDefinition[],
): SideBarQuickAction[] {
  return definitions.map((entry) => {
    const Icon = SIDEBAR_NAV_ICONS[entry.icon]
    return {
      id: entry.id,
      label: entry.name,
      to: entry.navigate,
      icon: (<Icon />) as ReactElement,
      navigable: entry.navigable,
    }
  })
}
