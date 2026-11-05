import type { ReactNode } from 'react'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseTabs} tab list and
 * {@link BaseTabPanel} content panels (LifePlanner.html `.tabs` / `.tab` / `.tabpanel`).
 */

/**
 * Single tab descriptor for {@link BaseTabs}.
 */
export type BaseTabItem<TId extends string = string> = {
  readonly id: TId
  readonly label: string
  /** Optional leading icon (LifePlanner.html tab icon + label). */
  readonly icon?: ReactNode
  /** When true, the tab is not selectable or focusable via arrow keys. */
  readonly disabled?: boolean
}

/**
 * Props for {@link BaseTabs}. Controlled selection with APG-style arrow-key
 * activation (automatic selection on focus move).
 */
export type BaseTabsProps<TId extends string = string> = {
  readonly tabs: readonly BaseTabItem<TId>[]
  /** Currently selected tab id (controlled). */
  readonly value: TId
  /** Fires when the selected tab changes (click or keyboard). */
  readonly onChange: (value: TId) => void
  /**
   * Accessible name for the `tablist`. Prefer a short section phrase
   * (e.g. `"Task sections"`).
   */
  readonly 'aria-label'?: string
  readonly className?: string
  /**
   * Optional panels: either nested {@link BaseTabPanel} nodes linked by `tabId`,
   * or a render prop receiving the active tab id.
   */
  readonly children?: ReactNode | ((activeId: TId) => ReactNode)
}

/**
 * Props for {@link BaseTabPanel}. Must be rendered under {@link BaseTabs}.
 */
export type BaseTabPanelProps = {
  /** Matches a {@link BaseTabItem.id} from the parent tab list. */
  readonly tabId: string
  readonly children?: ReactNode
  readonly className?: string
}

/**
 * Context coordinating tab / panel DOM ids and the active value for nested panels.
 */
export type BaseTabsContextValue = {
  readonly value: string
  readonly idPrefix: string
}
