import { useEffect, useState } from 'react'
import {
  ChevronRight,
  Columns3,
  Download,
  GitBranch,
  Star,
} from 'lucide-react'
import { BaseList } from '@/components/core/list/BaseList'
import { BaseSwitch } from '@/components/core/switch/BaseSwitch'
import { BaseTableExportPanel } from '@/components/structures/table/layout/panels/settings/export/BaseTableExportPanel'
import { BaseTableFieldsPanel } from '@/components/structures/table/layout/panels/settings/fields/BaseTableFieldsPanel'
import { useDataViewShellDrawer } from '@/components/structures/dataview/core/useDataViewShellDrawer'
import {
  EnumBaseTableSettingsMenuItem,
  getBaseTableSettingsMenuList,
} from '@/shared/enums/app/components/structures/table/layout/panels/settings/EnumBaseTableSettingsMenuRegistry'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import { buildFieldsMenuMeta } from '@/shared/utils/components/structures/table/layout/panels/settings/buildFieldsMenuMeta'
import type {
  BaseTableSettingsPanelProps,
  BaseTableSettingsPanelView,
} from '@/shared/types/app/components/structures/table/layout/panels/settings/BaseTableSettingsPanelTypes'

const SETTINGS_VIEW_TITLES = {
  fields: EnumAppDictionary.structures.TABLE_FIELDS,
  export: EnumAppDictionary.structures.TABLE_EXPORT,
} as const

const MENU_ICONS = {
  [EnumBaseTableSettingsMenuItem.FIELDS]: Columns3,
  [EnumBaseTableSettingsMenuItem.SUBTASKS]: GitBranch,
  [EnumBaseTableSettingsMenuItem.SET_DEFAULT_VIEW]: Star,
  [EnumBaseTableSettingsMenuItem.EXPORT]: Download,
} as const

/**
 * Created at: 07/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Customize-view settings drawer panel with menu navigation and sub-panels.
 */
export function BaseTableSettingsPanel<TRow>({
  columns,
  visibleColumnIds,
  onVisibleColumnIdsChange,
  showSubtasks,
  onShowSubtasksChange,
  isDefaultView,
  onIsDefaultViewChange,
  onExportCsv,
  onViewChange,
  className,
}: BaseTableSettingsPanelProps<TRow>) {
  const { setDrawerNavigation } = useDataViewShellDrawer()
  const dictionary = useAppDictionary()
  const [view, setView] = useState<BaseTableSettingsPanelView>('menu')

  useEffect(() => {
    onViewChange?.(view)
  }, [onViewChange, view])

  useEffect(() => {
    if (view === 'menu') {
      setDrawerNavigation(null)
      return
    }

    setDrawerNavigation({
      showBack: true,
      onBack: () => setView('menu'),
      titleOverride: dictionary(SETTINGS_VIEW_TITLES[view]),
    })

    return () => {
      setDrawerNavigation(null)
    }
  }, [dictionary, setDrawerNavigation, view])

  if (view === 'fields') {
    return (
      <BaseTableFieldsPanel
        columns={columns}
        visibleColumnIds={visibleColumnIds}
        onVisibleColumnIdsChange={onVisibleColumnIdsChange}
        className={className}
      />
    )
  }

  if (view === 'export') {
    return <BaseTableExportPanel onExportCsv={onExportCsv} className={className} />
  }

  const fieldsMeta = buildFieldsMenuMeta(visibleColumnIds.length)
  const menuItems = getBaseTableSettingsMenuList()

  return (
    <div className={joinClassNames('base-table-settings-panel', className)}>
      <div className="base-table-settings-panel__content">
        <BaseList aria-label={dictionary(EnumAppDictionary.structures.TABLE_CUSTOMIZE)}>
          {menuItems.map((item) => {
            const Icon = MENU_ICONS[item.id]

            if (item.id === EnumBaseTableSettingsMenuItem.SUBTASKS) {
              return (
                <li key={item.id} className="base-list-item">
                  <div className="base-list-item__static">
                    <span className="base-list-item__leading">
                      <Icon size={18} strokeWidth={2} aria-hidden="true" />
                    </span>
                    <span className="base-list-item__content">
                      <span className="base-list-item__label">{dictionary(item.label)}</span>
                    </span>
                    <span className="base-list-item__trailing">
                      <BaseSwitch
                        checked={showSubtasks}
                        onCheckedChange={onShowSubtasksChange}
                        aria-label={dictionary(EnumAppDictionary.structures.TABLE_TOGGLE, { label: dictionary(item.label) })}
                      />
                    </span>
                  </div>
                </li>
              )
            }

            if (item.id === EnumBaseTableSettingsMenuItem.SET_DEFAULT_VIEW) {
              return (
                <li key={item.id} className="base-list-item">
                  <div className="base-list-item__static">
                    <span className="base-list-item__leading">
                      <Icon size={18} strokeWidth={2} aria-hidden="true" />
                    </span>
                    <span className="base-list-item__content">
                      <span className="base-list-item__label">{dictionary(item.label)}</span>
                    </span>
                    <span className="base-list-item__trailing">
                      <BaseSwitch
                        checked={isDefaultView}
                        onCheckedChange={onIsDefaultViewChange}
                        aria-label={dictionary(EnumAppDictionary.structures.TABLE_TOGGLE, { label: dictionary(item.label) })}
                      />
                    </span>
                  </div>
                </li>
              )
            }

            if (item.id === EnumBaseTableSettingsMenuItem.FIELDS) {
              return (
                <li key={item.id} className="base-list-item">
                  <button
                    type="button"
                    className="base-list-item__button"
                    onClick={() => setView('fields')}
                  >
                    <span className="base-list-item__leading">
                      <Icon size={18} strokeWidth={2} aria-hidden="true" />
                    </span>
                    <span className="base-list-item__content">
                      <span className="base-list-item__label">{dictionary(item.label)}</span>
                      <span className="base-list-item__meta">{fieldsMeta}</span>
                    </span>
                    <span className="base-list-item__trailing">
                      <ChevronRight size={16} strokeWidth={2} aria-hidden="true" />
                    </span>
                  </button>
                </li>
              )
            }

            return (
              <li key={item.id} className="base-list-item">
                <button
                  type="button"
                  className="base-list-item__button"
                  onClick={() => setView('export')}
                >
                  <span className="base-list-item__leading">
                    <Icon size={18} strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="base-list-item__content">
                    <span className="base-list-item__label">{dictionary(item.label)}</span>
                  </span>
                  <span className="base-list-item__trailing">
                    <ChevronRight size={16} strokeWidth={2} aria-hidden="true" />
                  </span>
                </button>
              </li>
            )
          })}
        </BaseList>
      </div>
    </div>
  )
}
