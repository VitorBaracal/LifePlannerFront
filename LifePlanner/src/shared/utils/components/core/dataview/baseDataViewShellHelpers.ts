/**
 * Created at: 18/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Helpers for {@link BaseDataView} drawer panel titles and content resolution.
 */

import type { ReactNode } from 'react'

export type BaseDataViewDrawerPanel = 'filters' | 'groups' | 'settings'

const DEFAULT_FILTERS_PANEL_TITLE = 'Apply Filters'
const DEFAULT_GROUPS_PANEL_TITLE = 'Apply groups'
const DEFAULT_SETTINGS_PANEL_TITLE = 'Customize Table'

export type BaseDataViewDrawerPanels = {
  readonly filtersPanel?: ReactNode
  readonly filtersPanelTitle?: string
  readonly groupsPanel?: ReactNode
  readonly groupsPanelTitle?: string
  readonly settingsPanel?: ReactNode
  readonly settingsPanelTitle?: string
}

export type BaseDataViewDrawerContent = {
  readonly title: string
  readonly content?: ReactNode
}

/**
 * Resolves drawer title and body content for the active BaseDataView panel.
 */
export function resolveBaseDataViewDrawerContent(
  activeDrawer: BaseDataViewDrawerPanel | null,
  panels: BaseDataViewDrawerPanels,
): BaseDataViewDrawerContent | null {
  if (!activeDrawer) {
    return null
  }

  switch (activeDrawer) {
    case 'filters':
      return {
        title: panels.filtersPanelTitle ?? DEFAULT_FILTERS_PANEL_TITLE,
        content: panels.filtersPanel,
      }
    case 'groups':
      return {
        title: panels.groupsPanelTitle ?? DEFAULT_GROUPS_PANEL_TITLE,
        content: panels.groupsPanel,
      }
    case 'settings':
      return {
        title: panels.settingsPanelTitle ?? DEFAULT_SETTINGS_PANEL_TITLE,
        content: panels.settingsPanel,
      }
  }
}
