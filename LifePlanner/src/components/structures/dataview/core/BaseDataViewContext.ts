import { createContext, useContext, type ReactNode } from 'react'
import type { BaseTableDrawerNavigation } from '@/shared/types/app/components/structures/table/layout/panels/settings/BaseTableSettingsPanelTypes'

/**
 * Created at: 18/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Context for coordinating BaseDataView side drawer state.
 */

export type BaseDataViewDrawerPanel = 'filters' | 'groups' | 'settings'

export type BaseDataViewContextValue = {
  readonly activeDrawer: BaseDataViewDrawerPanel | null
  readonly isDrawerOpen: (panel: BaseDataViewDrawerPanel) => boolean
  readonly openDrawer: (panel: BaseDataViewDrawerPanel) => void
  readonly closeDrawer: () => void
  readonly toggleDrawer: (panel: BaseDataViewDrawerPanel) => void
  readonly drawerNavigation: BaseTableDrawerNavigation | null
  readonly setDrawerNavigation: (navigation: BaseTableDrawerNavigation | null) => void
  readonly hasGroupsPanel: boolean
  readonly hasSettingsPanel: boolean
  readonly filtersPanel?: ReactNode
  readonly filtersPanelTitle?: string
  readonly groupsPanel?: ReactNode
  readonly groupsPanelTitle?: string
}

export const BaseDataViewContext = createContext<BaseDataViewContextValue | null>(null)

/**
 * Returns the active {@link BaseDataView} side drawer controls.
 */
export function useBaseDataView(): BaseDataViewContextValue {
  const context = useContext(BaseDataViewContext)

  if (!context) {
    throw new Error('useBaseDataView must be used within BaseDataView.')
  }

  return context
}
