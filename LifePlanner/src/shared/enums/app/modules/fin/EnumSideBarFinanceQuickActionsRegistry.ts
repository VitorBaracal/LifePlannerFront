import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import type { SideBarNavDefinition } from '@/shared/types/app/core/SideBarNavDefinition'

/**
 * Created at: 15/07/2026
 * Author: Vitor Guimarães TI
 * Module: Finance
 * Description: Sidebar quick-action identifiers for the Finance module.
 */
export const EnumSideBarFinanceQuickAction = {
  NEW_TRANSACTION: 'new-tx',
  NEW_ACCOUNT: 'new-account',
  IMPORT_STATEMENT: 'import-statement',
} as const

export type SideBarFinanceQuickActionId =
  (typeof EnumSideBarFinanceQuickAction)[keyof typeof EnumSideBarFinanceQuickAction]

/**
 * Created at: 15/07/2026
 * Author: Vitor Guimarães TI
 * Module: Finance
 * Description: Registry of Finance sidebar quick actions (name, icon, navigate).
 */
export const EnumSideBarFinanceQuickActionsRegistry: Record<
  SideBarFinanceQuickActionId,
  SideBarNavDefinition
> = {
  [EnumSideBarFinanceQuickAction.NEW_TRANSACTION]: {
    id: EnumSideBarFinanceQuickAction.NEW_TRANSACTION,
    name: EnumAppDictionary.fin.QUICK_NEW_TRANSACTION,
    icon: 'transfer',
    navigate: '/finance/transactions/new',
    navigable: false,
  },
  [EnumSideBarFinanceQuickAction.NEW_ACCOUNT]: {
    id: EnumSideBarFinanceQuickAction.NEW_ACCOUNT,
    name: EnumAppDictionary.fin.QUICK_NEW_ACCOUNT,
    icon: 'wallet',
    navigate: '/finance/accounts/new',
    navigable: false,
  },
  [EnumSideBarFinanceQuickAction.IMPORT_STATEMENT]: {
    id: EnumSideBarFinanceQuickAction.IMPORT_STATEMENT,
    name: EnumAppDictionary.fin.QUICK_IMPORT_STATEMENT,
    icon: 'doc',
    navigate: '/finance/import',
    navigable: false,
  },
}

export const SIDEBAR_FINANCE_QUICK_ACTIONS_LIST: readonly SideBarNavDefinition[] =
  [
    EnumSideBarFinanceQuickActionsRegistry[
      EnumSideBarFinanceQuickAction.NEW_TRANSACTION
    ],
    EnumSideBarFinanceQuickActionsRegistry[
      EnumSideBarFinanceQuickAction.NEW_ACCOUNT
    ],
    EnumSideBarFinanceQuickActionsRegistry[
      EnumSideBarFinanceQuickAction.IMPORT_STATEMENT
    ],
  ]
