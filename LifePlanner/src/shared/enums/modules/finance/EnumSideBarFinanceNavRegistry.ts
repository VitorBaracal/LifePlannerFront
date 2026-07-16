import { AppRoutes } from '@/app/router/routes/AppRoutes'
import type { SideBarNavDefinition } from '@/shared/mappers/entities/navigation/SideBarNavDefinition'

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
    name: 'Dashboard',
    icon: 'dashboard',
    navigate: AppRoutes.FINANCE_OVERVIEW,
    navigable: true,
  },
  [EnumSideBarFinanceNav.ACCOUNTS]: {
    id: EnumSideBarFinanceNav.ACCOUNTS,
    name: 'Accounts',
    icon: 'wallet',
    navigate: '/finance/accounts',
    navigable: false,
  },
  [EnumSideBarFinanceNav.TRANSACTIONS]: {
    id: EnumSideBarFinanceNav.TRANSACTIONS,
    name: 'Transactions',
    icon: 'transfer',
    navigate: '/finance/transactions',
    navigable: false,
  },
  [EnumSideBarFinanceNav.CARDS]: {
    id: EnumSideBarFinanceNav.CARDS,
    name: 'Cards',
    icon: 'card',
    navigate: '/finance/cards',
    navigable: false,
  },
  [EnumSideBarFinanceNav.BUDGETS]: {
    id: EnumSideBarFinanceNav.BUDGETS,
    name: 'Budgets',
    icon: 'folder',
    navigate: '/finance/budgets',
    navigable: false,
  },
  [EnumSideBarFinanceNav.REPORTS]: {
    id: EnumSideBarFinanceNav.REPORTS,
    name: 'Reports',
    icon: 'chart',
    navigate: '/finance/reports',
    navigable: false,
  },
  [EnumSideBarFinanceNav.CATEGORIES]: {
    id: EnumSideBarFinanceNav.CATEGORIES,
    name: 'Categories',
    icon: 'tag',
    navigate: '/finance/categories',
    navigable: false,
  },
  [EnumSideBarFinanceNav.GOALS]: {
    id: EnumSideBarFinanceNav.GOALS,
    name: 'Goals',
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
