import { AppRoutes } from '@/app/router/routes/AppRoutes'
import type { SideBarNavDefinition } from '@/shared/mappers/entities/navigation/SideBarNavDefinition'

/**
 * Created at: 14/07/2026
 * Author: Vitor Guimarães TI
 * Module: Travel
 * Description: Sidebar navigation item identifiers for the Travel module.
 */
export const EnumSideBarTravelNav = {
  DASHBOARD: 'dashboard',
  TRIPS: 'trips',
  RESERVATIONS: 'reservations',
  FLIGHTS: 'flights',
  HOTELS: 'hotels',
  EXPENSES: 'expenses',
  DOCUMENTS: 'documents',
  PACKING: 'packing',
} as const

export type SideBarTravelNavId =
  (typeof EnumSideBarTravelNav)[keyof typeof EnumSideBarTravelNav]

/**
 * Created at: 14/07/2026
 * Author: Vitor Guimarães TI
 * Module: Travel
 * Description: Registry of Travel sidebar nav entries (name, icon, navigate).
 */
export const EnumSideBarTravelNavRegistry: Record<
  SideBarTravelNavId,
  SideBarNavDefinition
> = {
  [EnumSideBarTravelNav.DASHBOARD]: {
    id: EnumSideBarTravelNav.DASHBOARD,
    name: 'Dashboard',
    icon: 'dashboard',
    navigate: AppRoutes.TRAVEL_TRIPS,
    navigable: true,
  },
  [EnumSideBarTravelNav.TRIPS]: {
    id: EnumSideBarTravelNav.TRIPS,
    name: 'Trips',
    icon: 'plane',
    navigate: '/travel/trips-list',
    navigable: false,
  },
  [EnumSideBarTravelNav.RESERVATIONS]: {
    id: EnumSideBarTravelNav.RESERVATIONS,
    name: 'Reservations',
    icon: 'booking',
    navigate: '/travel/reservations',
    navigable: false,
  },
  [EnumSideBarTravelNav.FLIGHTS]: {
    id: EnumSideBarTravelNav.FLIGHTS,
    name: 'Flights',
    icon: 'plane',
    navigate: '/travel/flights',
    navigable: false,
  },
  [EnumSideBarTravelNav.HOTELS]: {
    id: EnumSideBarTravelNav.HOTELS,
    name: 'Hotels',
    icon: 'hotel',
    navigate: '/travel/hotels',
    navigable: false,
  },
  [EnumSideBarTravelNav.EXPENSES]: {
    id: EnumSideBarTravelNav.EXPENSES,
    name: 'Expenses',
    icon: 'transfer',
    navigate: '/travel/expenses',
    navigable: false,
  },
  [EnumSideBarTravelNav.DOCUMENTS]: {
    id: EnumSideBarTravelNav.DOCUMENTS,
    name: 'Documents',
    icon: 'doc',
    navigate: '/travel/documents',
    navigable: false,
  },
  [EnumSideBarTravelNav.PACKING]: {
    id: EnumSideBarTravelNav.PACKING,
    name: 'Packing Lists',
    icon: 'pack',
    navigate: '/travel/packing',
    navigable: false,
  },
}

export const SIDEBAR_TRAVEL_NAV_LIST: readonly SideBarNavDefinition[] = [
  EnumSideBarTravelNavRegistry[EnumSideBarTravelNav.DASHBOARD],
  EnumSideBarTravelNavRegistry[EnumSideBarTravelNav.TRIPS],
  EnumSideBarTravelNavRegistry[EnumSideBarTravelNav.RESERVATIONS],
  EnumSideBarTravelNavRegistry[EnumSideBarTravelNav.FLIGHTS],
  EnumSideBarTravelNavRegistry[EnumSideBarTravelNav.HOTELS],
  EnumSideBarTravelNavRegistry[EnumSideBarTravelNav.EXPENSES],
  EnumSideBarTravelNavRegistry[EnumSideBarTravelNav.DOCUMENTS],
  EnumSideBarTravelNavRegistry[EnumSideBarTravelNav.PACKING],
]
