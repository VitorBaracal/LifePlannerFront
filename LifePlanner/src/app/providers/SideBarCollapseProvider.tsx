import {
  useCallback,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { SideBarCollapseContext } from '@/app/providers/SideBarCollapseContext'

const STORAGE_KEY = 'lifeplanner.sidebar.collapsed'

/**
 * Created at: 21/07/2026
 * Author: Vitor Guimarães TI
 * Description: Provides sidebar collapse state and persists it in localStorage.
 */
type SideBarCollapseProviderProps = {
  readonly children: ReactNode
}

function loadCollapsed(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}

function saveCollapsed(collapsed: boolean): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(collapsed))
  } catch {
    // Ignore storage failures (private mode, quota, etc.).
  }
}

export function SideBarCollapseProvider({
  children,
}: SideBarCollapseProviderProps) {
  const [isCollapsed, setCollapsedState] = useState<boolean>(() =>
    loadCollapsed(),
  )

  const setCollapsed = useCallback((collapsed: boolean) => {
    saveCollapsed(collapsed)
    setCollapsedState(collapsed)
  }, [])

  const toggleCollapsed = useCallback(() => {
    setCollapsed(!isCollapsed)
  }, [isCollapsed, setCollapsed])

  const value = useMemo(
    () => ({
      isCollapsed,
      setCollapsed,
      toggleCollapsed,
    }),
    [isCollapsed, setCollapsed, toggleCollapsed],
  )

  return (
    <SideBarCollapseContext.Provider value={value}>
      {children}
    </SideBarCollapseContext.Provider>
  )
}
