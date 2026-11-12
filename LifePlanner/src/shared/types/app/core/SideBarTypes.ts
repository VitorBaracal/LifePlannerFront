import type { ReactNode } from 'react'
import type { AppDictionaryId } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import type { ModuleSystemIcon } from '@/shared/types/app/core/ModuleSystemDefinition'

/**
 * Created at: 13/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Shared prop contracts for the generic module sidebar.
 */

export type SideBarNavItem = {
  readonly id: string
  readonly label: AppDictionaryId
  readonly to: string
  readonly icon?: ReactNode
  readonly navigable?: boolean
}

type SideBarContextItemBase = {
  readonly id: string
  readonly to: string
  readonly navigable?: boolean
}

export type SideBarContextTaskItem = SideBarContextItemBase & {
  readonly kind: 'task'
  readonly label: string
  readonly time: string
  readonly statusColor: string
}

export type SideBarContextTransactionItem = SideBarContextItemBase & {
  readonly kind: 'transaction'
  readonly label: string
  readonly amount: string
  readonly amountTone: 'positive' | 'negative'
  readonly accentColor: string
}

export type SideBarContextTripItem = SideBarContextItemBase & {
  readonly kind: 'trip'
  readonly label: string
  readonly dateRange: string
  readonly statusLabel: string
  readonly thumbnailColor: string
}

export type SideBarContextItem =
  | SideBarContextTaskItem
  | SideBarContextTransactionItem
  | SideBarContextTripItem

export type SideBarContextSection = {
  readonly title: string
  readonly count: number
  readonly seeAllLabel?: string
  readonly seeAllTo?: string
  readonly seeAllNavigable?: boolean
  readonly items: readonly SideBarContextItem[]
}

export type SideBarQuickAction = {
  readonly id: string
  readonly label: AppDictionaryId
  readonly to: string
  readonly icon?: ReactNode
  readonly navigable?: boolean
  readonly onClick?: () => void
}

export type SideBarHeaderConfig = {
  readonly title: AppDictionaryId
  readonly icon: ModuleSystemIcon
}

export type SideBarProps = {
  readonly header: SideBarHeaderConfig
  readonly navItems: readonly SideBarNavItem[]
  readonly quickActions: readonly SideBarQuickAction[]
  readonly context?: SideBarContextSection
}
