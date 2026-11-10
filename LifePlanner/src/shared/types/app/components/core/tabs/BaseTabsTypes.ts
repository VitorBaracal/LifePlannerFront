import type { ReactNode } from 'react'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseTabs} tab list and
 * {@link BaseTabPanel} content panels (LifePlanner.html `.tabs` / `.tab` / `.tabpanel`).
 */

export type BaseTabItem<TId extends string = string> = {
  readonly id: TId
  readonly label: string
  readonly icon?: ReactNode
  readonly disabled?: boolean
}

export type BaseTabsProps<TId extends string = string> = {
  readonly 'aria-label'?: string
  readonly tabs: readonly BaseTabItem<TId>[]
  readonly value: TId
  readonly children?: ReactNode | ((activeId: TId) => ReactNode)
  readonly onChange: (value: TId) => void
  readonly className?: string
}

export type BaseTabPanelProps = {
  readonly tabId: string
  readonly children?: ReactNode
  readonly className?: string
}

export type BaseTabsContextValue = {
  readonly value: string
  readonly idPrefix: string
}
