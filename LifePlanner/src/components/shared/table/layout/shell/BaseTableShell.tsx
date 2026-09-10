import { useCallback, useMemo, useState, type CSSProperties, type ReactNode } from 'react'
import { joinClassNames } from '@/shared/utils/components/core/joinClassNames'
import { BaseTableSideDrawer } from '@/components/shared/table/layout/panels/BaseTableSideDrawer'
import {
  BaseTableShellContext,
  type BaseTableDrawerPanel,
  type BaseTableShellContextValue,
} from '@/components/shared/table/layout/shell/BaseTableShellContext'
import type { BaseTableShellProps } from '@/shared/types/app/components/shared/table/layout/shell/BaseTableShellTypes'
import type { BaseTableDrawerNavigation } from '@/shared/types/app/components/shared/table/layout/panels/settings/BaseTableSettingsPanelTypes'

/**
 * Created at: 31/08/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Surface wrapper for data table layout with header, body, and footer slots.
 */

const DEFAULT_FILTERS_PANEL_TITLE = 'Apply Filters'
const DEFAULT_GROUPS_PANEL_TITLE = 'Apply groups'
const DEFAULT_SETTINGS_PANEL_TITLE = 'Customize Table'

/**
 * Resolves drawer title and body content for the active panel.
 */
function getActiveDrawerContent(
  activeDrawer: BaseTableDrawerPanel | null,
  panels: {
    readonly filtersPanel?: ReactNode
    readonly filtersPanelTitle?: string
    readonly groupsPanel?: ReactNode
    readonly groupsPanelTitle?: string
    readonly settingsPanel?: ReactNode
    readonly settingsPanelTitle?: string
  },
): { readonly title: string; readonly content?: ReactNode } | null {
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

export function BaseTableShell({
  header,
  body,
  footer,
  filtersPanel,
  filtersPanelTitle,
  groupsPanel,
  groupsPanelTitle,
  settingsPanel,
  settingsPanelTitle,
  accentColor,
  className,
}: BaseTableShellProps) {
  const [activeDrawer, setActiveDrawer] = useState<BaseTableDrawerPanel | null>(null)
  const [drawerNavigation, setDrawerNavigation] = useState<BaseTableDrawerNavigation | null>(
    null,
  )

  const closeDrawer = useCallback(() => {
    setActiveDrawer(null)
    setDrawerNavigation(null)
  }, [])

  const shellContext = useMemo<BaseTableShellContextValue>(
    () => ({
      activeDrawer,
      isDrawerOpen: (panel) => activeDrawer === panel,
      openDrawer: (panel) => setActiveDrawer(panel),
      closeDrawer,
      toggleDrawer: (panel) =>
        setActiveDrawer((current) => {
          if (current === panel) {
            setDrawerNavigation(null)
            return null
          }

          setDrawerNavigation(null)
          return panel
        }),
      drawerNavigation,
      setDrawerNavigation,
    }),
    [activeDrawer, closeDrawer, drawerNavigation],
  )

  const shellStyle = accentColor
    ? ({ '--dt-accent': accentColor } as CSSProperties)
    : undefined

  const activeDrawerContent = getActiveDrawerContent(activeDrawer, {
    filtersPanel,
    filtersPanelTitle,
    groupsPanel,
    groupsPanelTitle,
    settingsPanel,
    settingsPanelTitle,
  })

  return (
    <BaseTableShellContext.Provider value={shellContext}>
      <section
        className={joinClassNames('base-table-shell', className)}
        style={shellStyle}
      >
        <header className="base-table-shell__header">{header}</header>
        <div className="base-table-shell__body">{body}</div>
        {footer ? <footer className="base-table-shell__footer">{footer}</footer> : null}

        <BaseTableSideDrawer
          isOpen={activeDrawer != null}
          onClose={shellContext.closeDrawer}
          title={drawerNavigation?.titleOverride ?? activeDrawerContent?.title ?? ''}
          showBack={drawerNavigation?.showBack ?? false}
          onBack={drawerNavigation?.onBack}
        >
          {activeDrawerContent?.content}
        </BaseTableSideDrawer>
      </section>
    </BaseTableShellContext.Provider>
  )
}
