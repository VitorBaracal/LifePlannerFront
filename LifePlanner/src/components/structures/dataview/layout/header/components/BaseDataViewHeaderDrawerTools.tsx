import { Filter, Layers, Settings } from 'lucide-react'
import { useBaseDataView } from '@/components/structures/dataview/core/BaseDataViewContext'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { BaseDataViewHeaderDrawerToolsProps } from '@/shared/types/app/components/structures/dataview/layout/BaseDataViewHeaderTypes'

/**
 * Created at: 20/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Drawer trigger buttons for BaseDataView header toolbar — filters, groups, and settings.
 */
export function BaseDataViewHeaderDrawerTools({
  presentation = 'table',
  hasActiveGroups = false,
  className,
}: BaseDataViewHeaderDrawerToolsProps) {
  const { isDrawerOpen, toggleDrawer, hasSettingsPanel } = useBaseDataView()
  const dictionary = useAppDictionary()
  const showGroupsTool = presentation === 'table'

  return (
    <div className={joinClassNames('base-data-view-header-toolbar__drawer-tools', className)}>
      <button
        type="button"
        className="base-data-view-header-toolbar__icon-tool"
        aria-label={dictionary(EnumAppDictionary.structures.DATAVIEW_APPLY_FILTERS)}
        aria-expanded={isDrawerOpen('filters')}
        onClick={() => toggleDrawer('filters')}
      >
        <Filter size={18} strokeWidth={2} aria-hidden="true" />
      </button>

      {showGroupsTool ? (
        <button
          type="button"
          className={joinClassNames(
            'base-data-view-header-toolbar__icon-tool',
            hasActiveGroups && 'base-data-view-header-toolbar__icon-tool--active',
          )}
          aria-label={dictionary(EnumAppDictionary.structures.DATAVIEW_GROUP_FIELD)}
          aria-expanded={isDrawerOpen('groups')}
          aria-pressed={hasActiveGroups}
          onClick={() => toggleDrawer('groups')}
        >
          <Layers size={18} strokeWidth={2} aria-hidden="true" />
        </button>
      ) : null}

      {hasSettingsPanel ? (
        <button
          type="button"
          className="base-data-view-header-toolbar__icon-tool"
          aria-label={dictionary(EnumAppDictionary.structures.DATAVIEW_VIEW_SETTINGS)}
          aria-expanded={isDrawerOpen('settings')}
          onClick={() => toggleDrawer('settings')}
        >
          <Settings size={18} strokeWidth={2} aria-hidden="true" />
        </button>
      ) : null}
    </div>
  )
}
