import { createContext, useContext } from 'react'

/**
 * Created at: 01/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Context for coordinating the data table shell side drawer state.
 */

export type BaseTableDrawerPanel = 'filters' | 'groups' | 'settings'

export type BaseTableShellContextValue = {
  readonly activeDrawer: BaseTableDrawerPanel | null
  readonly isDrawerOpen: (panel: BaseTableDrawerPanel) => boolean
  readonly openDrawer: (panel: BaseTableDrawerPanel) => void
  readonly closeDrawer: () => void
  readonly toggleDrawer: (panel: BaseTableDrawerPanel) => void
}

export const BaseTableShellContext =
  createContext<BaseTableShellContextValue | null>(null)

/**
 * Returns the active {@link BaseTableShell} side drawer controls.
 */
export function useBaseTableShell(): BaseTableShellContextValue {
  const context = useContext(BaseTableShellContext)

  if (!context) {
    throw new Error('useBaseTableShell must be used within BaseTableShell.')
  }

  return context
}
