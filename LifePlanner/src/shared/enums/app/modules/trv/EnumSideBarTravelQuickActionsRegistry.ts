import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import type { SideBarNavDefinition } from '@/shared/types/app/core/SideBarNavDefinition'

/**
 * Created at: 15/07/2026
 * Author: Vitor Guimarães TI
 * Module: Travel
 * Description: Sidebar quick-action identifiers for the Travel module.
 */
export const EnumSideBarTravelQuickAction = {
  NEW_TRIP: 'new-trip',
  NEW_RESERVATION: 'new-reservation',
  ADD_EXPENSE: 'add-expense',
} as const

export type SideBarTravelQuickActionId =
  (typeof EnumSideBarTravelQuickAction)[keyof typeof EnumSideBarTravelQuickAction]

/**
 * Created at: 15/07/2026
 * Author: Vitor Guimarães TI
 * Module: Travel
 * Description: Registry of Travel sidebar quick actions (name, icon, navigate).
 */
export const EnumSideBarTravelQuickActionsRegistry: Record<
  SideBarTravelQuickActionId,
  SideBarNavDefinition
> = {
  [EnumSideBarTravelQuickAction.NEW_TRIP]: {
    id: EnumSideBarTravelQuickAction.NEW_TRIP,
    name: EnumAppDictionary.trv.QUICK_NEW_TRIP,
    icon: 'plane',
    navigate: '/travel/trips/new',
    navigable: false,
  },
  [EnumSideBarTravelQuickAction.NEW_RESERVATION]: {
    id: EnumSideBarTravelQuickAction.NEW_RESERVATION,
    name: EnumAppDictionary.trv.QUICK_NEW_RESERVATION,
    icon: 'booking',
    navigate: '/travel/reservations/new',
    navigable: false,
  },
  [EnumSideBarTravelQuickAction.ADD_EXPENSE]: {
    id: EnumSideBarTravelQuickAction.ADD_EXPENSE,
    name: EnumAppDictionary.trv.QUICK_ADD_EXPENSE,
    icon: 'transfer',
    navigate: '/travel/expenses/new',
    navigable: false,
  },
}

export const SIDEBAR_TRAVEL_QUICK_ACTIONS_LIST: readonly SideBarNavDefinition[] =
  [
    EnumSideBarTravelQuickActionsRegistry[EnumSideBarTravelQuickAction.NEW_TRIP],
    EnumSideBarTravelQuickActionsRegistry[
      EnumSideBarTravelQuickAction.NEW_RESERVATION
    ],
    EnumSideBarTravelQuickActionsRegistry[
      EnumSideBarTravelQuickAction.ADD_EXPENSE
    ],
  ]
