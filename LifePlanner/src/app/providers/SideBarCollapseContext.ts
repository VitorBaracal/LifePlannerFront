import { createContext } from 'react'

/**
 * Created at: 21/07/2026
 * Author: Vitor Guimarães TI
 * Description: React context contract for sidebar collapsed/expanded state.
 */
export type SideBarCollapseContextValue = {
  readonly isCollapsed: boolean
  readonly setCollapsed: (collapsed: boolean) => void
  readonly toggleCollapsed: () => void
}

export const SideBarCollapseContext =
  createContext<SideBarCollapseContextValue | null>(null)
