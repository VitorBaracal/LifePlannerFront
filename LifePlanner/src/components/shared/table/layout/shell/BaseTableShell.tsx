import { useCallback, useMemo, useState, type CSSProperties } from 'react'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import { BaseTableSideDrawer } from '@/components/shared/table/layout/panels/BaseTableSideDrawer'
import {
  BaseTableShellContext,
  type BaseTableDrawerPanel,
  type BaseTableShellContextValue,
} from '@/components/shared/table/layout/shell/BaseTableShellContext'
import type { BaseTableShellProps } from '@/shared/types/app/components/shared/table/layout/shell/BaseTableShellTypes'
import type { BaseTableDrawerNavigation } from '@/shared/types/app/components/shared/table/layout/panels/settings/BaseTableSettingsPanelTypes'
import { resolveBaseTableShellDrawerContent } from '@/shared/utils/components/shared/table/layout/shell/baseTableShellHelpers'

/**
 * Created at: 31/08/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Surface wrapper for data table layout with header, body, and footer slots.
 */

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

  const activeDrawerContent = resolveBaseTableShellDrawerContent(activeDrawer, {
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
