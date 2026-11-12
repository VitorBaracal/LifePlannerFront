import { AppRoutes } from '@/app/router/routes/AppRoutes'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import type { SideBarNavDefinition } from '@/shared/types/app/core/SideBarNavDefinition'

/**
 * Created at: 14/07/2026
 * Author: Vitor Guimarães TI
 * Module: Finance
 * Description: Sidebar navigation item identifiers for the Finance module.
 */
export const EnumSideBarFinanceNav = {
  DASHBOARD: 'dashboard',
  ACCOUNTS: 'accounts',
  TRANSACTIONS: 'transactions',
  CARDS: 'cards',
  BUDGETS: 'budgets',
  REPORTS: 'reports',
  CATEGORIES: 'categories',
  GOALS: 'goals',
} as const

export type SideBarFinanceNavId =
  (typeof EnumSideBarFinanceNav)[keyof typeof EnumSideBarFinanceNav]

/**
 * Created at: 14/07/2026
 * Author: Vitor Guimarães TI
 * Module: Finance
 * Description: Registry of Finance sidebar nav entries (name, icon, navigate).
 */
export const EnumSideBarFinanceNavRegistry: Record<
  SideBarFinanceNavId,
  SideBarNavDefinition
> = {
  [EnumSideBarFinanceNav.DASHBOARD]: {
    id: EnumSideBarFinanceNav.DASHBOARD,
    name: EnumAppDictionary.fin.NAV_DASHBOARD,
    icon: 'dashboard',
    navigate: AppRoutes.FINANCE_OVERVIEW,
    navigable: true,
  },
  [EnumSideBarFinanceNav.ACCOUNTS]: {
    id: EnumSideBarFinanceNav.ACCOUNTS,
    name: EnumAppDictionary.fin.NAV_ACCOUNTS,
    icon: 'wallet',
    navigate: '/finance/accounts',
    navigable: false,
  },
  [EnumSideBarFinanceNav.TRANSACTIONS]: {
    id: EnumSideBarFinanceNav.TRANSACTIONS,
    name: EnumAppDictionary.fin.NAV_TRANSACTIONS,
    icon: 'transfer',
    navigate: '/finance/transactions',
    navigable: false,
  },
  [EnumSideBarFinanceNav.CARDS]: {
    id: EnumSideBarFinanceNav.CARDS,
    name: EnumAppDictionary.fin.NAV_CARDS,
    icon: 'card',
    navigate: '/finance/cards',
    navigable: false,
  },
  [EnumSideBarFinanceNav.BUDGETS]: {
    id: EnumSideBarFinanceNav.BUDGETS,
    name: EnumAppDictionary.fin.NAV_BUDGETS,
    icon: 'folder',
    navigate: '/finance/budgets',
    navigable: false,
  },
  [EnumSideBarFinanceNav.REPORTS]: {
    id: EnumSideBarFinanceNav.REPORTS,
    name: EnumAppDictionary.fin.NAV_REPORTS,
    icon: 'chart',
    navigate: '/finance/reports',
    navigable: false,
  },
  [EnumSideBarFinanceNav.CATEGORIES]: {
    id: EnumSideBarFinanceNav.CATEGORIES,
    name: EnumAppDictionary.fin.NAV_CATEGORIES,
    icon: 'tag',
    navigate: '/finance/categories',
    navigable: false,
  },
  [EnumSideBarFinanceNav.GOALS]: {
    id: EnumSideBarFinanceNav.GOALS,
    name: EnumAppDictionary.fin.NAV_GOALS,
    icon: 'target',
    navigate: '/finance/goals',
    navigable: false,
  },
}

export const SIDEBAR_FINANCE_NAV_LIST: readonly SideBarNavDefinition[] = [
  EnumSideBarFinanceNavRegistry[EnumSideBarFinanceNav.DASHBOARD],
  EnumSideBarFinanceNavRegistry[EnumSideBarFinanceNav.ACCOUNTS],
  EnumSideBarFinanceNavRegistry[EnumSideBarFinanceNav.TRANSACTIONS],
  EnumSideBarFinanceNavRegistry[EnumSideBarFinanceNav.CARDS],
  EnumSideBarFinanceNavRegistry[EnumSideBarFinanceNav.BUDGETS],
  EnumSideBarFinanceNavRegistry[EnumSideBarFinanceNav.REPORTS],
  EnumSideBarFinanceNavRegistry[EnumSideBarFinanceNav.CATEGORIES],
  EnumSideBarFinanceNavRegistry[EnumSideBarFinanceNav.GOALS],
]
