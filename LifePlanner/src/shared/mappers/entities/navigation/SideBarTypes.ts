import type { ReactNode } from 'react'
import type { ModuleSystemIcon } from '@/shared/mappers/entities/navigation/ModuleSystemDefinition'

/**
 * Created at: 13/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Shared prop contracts for the generic module sidebar.
 */

export type SideBarNavItem = {
  readonly id: string
  readonly label: string
  readonly to: string
  readonly icon?: ReactNode
  /** When false, renders as a non-navigating control (route not wired yet). */
  readonly navigable?: boolean
}

type SideBarContextItemBase = {
  readonly id: string
  readonly to: string
  /** When false, renders as a non-navigating control (route not wired yet). */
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
  /** When false, "see all" does not navigate (route not wired yet). */
  readonly seeAllNavigable?: boolean
  readonly items: readonly SideBarContextItem[]
}

export type SideBarQuickAction = {
  readonly id: string
  readonly label: string
  readonly to: string
  readonly icon?: ReactNode
  /** When false, renders as a non-navigating control (route not wired yet). */
  readonly navigable?: boolean
  /** Optional side effect (e.g. open modal) when the action is triggered. */
  readonly onClick?: () => void
}

export type SideBarHeaderConfig = {
  readonly title: string
  readonly icon: ModuleSystemIcon
}

export type SideBarProps = {
  readonly header: SideBarHeaderConfig
  readonly navItems: readonly SideBarNavItem[]
  readonly context?: SideBarContextSection
  readonly quickActions: readonly SideBarQuickAction[]
}
