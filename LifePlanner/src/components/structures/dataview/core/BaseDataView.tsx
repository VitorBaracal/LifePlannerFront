import { useCallback, useMemo, useState, type CSSProperties } from 'react'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import {
  BaseDataViewContext,
  type BaseDataViewContextValue,
  type BaseDataViewDrawerPanel,
} from '@/components/structures/dataview/core/BaseDataViewContext'
import { BaseDataViewSideDrawer } from '@/components/structures/dataview/layout/panels/BaseDataViewSideDrawer'
import type { BaseDataViewProps } from '@/shared/types/app/components/structures/dataview/BaseDataViewTypes'
import type { BaseTableDrawerNavigation } from '@/shared/types/app/components/structures/table/layout/panels/settings/BaseTableSettingsPanelTypes'
import {
  resolveBaseDataViewDrawerContent,
  shouldRenderBaseDataViewFooter,
} from '@/shared/utils/components/structures/dataview/baseDataViewShellHelpers'

/**
 * Created at: 18/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Shell container for multi-presentation data views with header, body, footer, and drawers.
 */
export function BaseDataView({
  header,
  body,
  presentation,
  footer,
  filtersPanel,
  filtersPanelTitle,
  groupsPanel,
  groupsPanelTitle,
  settingsPanel,
  settingsPanelTitle,
  accentColor,
  className,
}: BaseDataViewProps) {
  const [activeDrawer, setActiveDrawer] = useState<BaseDataViewDrawerPanel | null>(null)
  const [drawerNavigation, setDrawerNavigation] = useState<BaseTableDrawerNavigation | null>(
    null,
  )

  const closeDrawer = useCallback(() => {
    setActiveDrawer(null)
    setDrawerNavigation(null)
  }, [])

  const shellContext = useMemo<BaseDataViewContextValue>(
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
      hasGroupsPanel: groupsPanel != null,
      hasSettingsPanel: settingsPanel != null,
      filtersPanel,
      filtersPanelTitle,
      groupsPanel,
      groupsPanelTitle,
    }),
    [
      activeDrawer,
      closeDrawer,
      drawerNavigation,
      filtersPanel,
      filtersPanelTitle,
      groupsPanel,
      groupsPanelTitle,
      settingsPanel,
    ],
  )

  const shellStyle = accentColor
    ? ({ '--dv-accent': accentColor } as CSSProperties)
    : undefined

  const activeDrawerContent = resolveBaseDataViewDrawerContent(activeDrawer, {
    filtersPanel,
    filtersPanelTitle,
    groupsPanel,
    groupsPanelTitle,
    settingsPanel,
    settingsPanelTitle,
  })

  return (
    <BaseDataViewContext.Provider value={shellContext}>
      <section
        className={joinClassNames('base-data-view', className)}
        style={shellStyle}
      >
        <header className="base-data-view__header">{header}</header>
        <div className="base-data-view__body">{body}</div>
        {footer && shouldRenderBaseDataViewFooter(presentation) ? (
          <footer className="base-data-view__footer">{footer}</footer>
        ) : null}

        <BaseDataViewSideDrawer
          isOpen={activeDrawer === 'settings'}
          onClose={shellContext.closeDrawer}
          title={drawerNavigation?.titleOverride ?? activeDrawerContent?.title ?? ''}
          showBack={drawerNavigation?.showBack ?? false}
          onBack={drawerNavigation?.onBack}
        >
          {activeDrawer === 'settings' ? activeDrawerContent?.content : null}
        </BaseDataViewSideDrawer>
      </section>
    </BaseDataViewContext.Provider>
  )
}
