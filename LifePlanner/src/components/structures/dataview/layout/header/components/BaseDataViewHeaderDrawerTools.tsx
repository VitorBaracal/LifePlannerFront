import { Filter, Layers, Settings } from 'lucide-react'
import { BaseDataViewToolPopover } from '@/components/structures/dataview/layout/header/components/BaseDataViewToolPopover'
import { useBaseDataView } from '@/components/structures/dataview/core/BaseDataViewContext'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { BaseDataViewHeaderDrawerToolsProps } from '@/shared/types/app/components/structures/dataview/layout/BaseDataViewHeaderTypes'

/**
 * Created at: 20/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Toolbar buttons for BaseDataView filters, groups, and settings. Filters and groups float.
 */
export function BaseDataViewHeaderDrawerTools({
  presentation = 'table',
  hasActiveGroups = false,
  className,
}: BaseDataViewHeaderDrawerToolsProps) {
  const {
    isDrawerOpen,
    toggleDrawer,
    hasGroupsPanel,
    hasSettingsPanel,
    filtersPanel,
    filtersPanelTitle,
    groupsPanel,
    groupsPanelTitle,
  } = useBaseDataView()
  const dictionary = useAppDictionary()
  const showGroupsTool = presentation === 'table' || (presentation === 'list' && hasGroupsPanel)
  const filtersLabel = filtersPanelTitle ?? dictionary(EnumAppDictionary.structures.DATAVIEW_APPLY_FILTERS)
  const groupsLabel = groupsPanelTitle ?? dictionary(EnumAppDictionary.structures.DATAVIEW_GROUP_FIELD)

  return (
    <div className={joinClassNames('base-data-view-header-toolbar__drawer-tools', className)}>
      <BaseDataViewToolPopover
        label={filtersLabel}
        open={isDrawerOpen('filters')}
        icon={<Filter size={18} strokeWidth={2} aria-hidden="true" />}
        onToggle={() => toggleDrawer('filters')}
      >
        {filtersPanel}
      </BaseDataViewToolPopover>

      {showGroupsTool ? (
        <BaseDataViewToolPopover
          label={groupsLabel}
          open={isDrawerOpen('groups')}
          pressed={hasActiveGroups}
          icon={<Layers size={18} strokeWidth={2} aria-hidden="true" />}
          onToggle={() => toggleDrawer('groups')}
          className="base-data-view-popover__panel--compact"
        >
          {groupsPanel}
        </BaseDataViewToolPopover>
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
