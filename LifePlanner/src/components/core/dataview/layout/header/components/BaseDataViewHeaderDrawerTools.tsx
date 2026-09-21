import { CircleCheck, Filter, Settings } from 'lucide-react'
import { useBaseDataView } from '@/components/core/dataview/core/BaseDataViewContext'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { BaseDataViewHeaderDrawerToolsProps } from '@/shared/types/app/components/core/dataview/layout/BaseDataViewHeaderTypes'

/**
 * Created at: 20/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Drawer trigger buttons for BaseDataView header toolbar — filters, groups, and settings.
 */
export function BaseDataViewHeaderDrawerTools({ className }: BaseDataViewHeaderDrawerToolsProps) {
  const { isDrawerOpen, toggleDrawer } = useBaseDataView()

  return (
    <div className={joinClassNames('base-data-view-header-toolbar__drawer-tools', className)}>
      <button
        type="button"
        className="base-data-view-header-toolbar__icon-tool"
        aria-label="Apply Filters"
        aria-expanded={isDrawerOpen('filters')}
        onClick={() => toggleDrawer('filters')}
      >
        <Filter size={18} strokeWidth={2} aria-hidden="true" />
      </button>

      <button
        type="button"
        className="base-data-view-header-toolbar__icon-tool"
        aria-label="Apply groups"
        aria-expanded={isDrawerOpen('groups')}
        onClick={() => toggleDrawer('groups')}
      >
        <CircleCheck size={18} strokeWidth={2} aria-hidden="true" />
      </button>

      <button
        type="button"
        className="base-data-view-header-toolbar__icon-tool"
        aria-label="View settings"
        aria-expanded={isDrawerOpen('settings')}
        onClick={() => toggleDrawer('settings')}
      >
        <Settings size={18} strokeWidth={2} aria-hidden="true" />
      </button>
    </div>
  )
}
