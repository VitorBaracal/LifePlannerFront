import { ChevronDown, CircleCheck, Filter, Plus, Settings } from 'lucide-react'
import { BaseSearchField } from '@/components/core/inputs/BaseSearchField'
import { joinClassNames } from '@/shared/utils/components/core/joinClassNames'
import type { BaseTableHeaderToolbarProps } from '@/shared/types/app/components/shared/table/layout/header/BaseTableHeaderTypes'
import { useBaseTableShell } from '@/components/shared/table/layout/shell/BaseTableShellContext'

/**
 * Created at: 01/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Right-aligned toolbar for the data table header — search, filters, groups, settings, and primary action.
 */
export function BaseTableHeaderToolbar({
  search,
  primaryActionLabel = 'New item',
  onPrimaryActionClick,
  className,
}: BaseTableHeaderToolbarProps) {
  const { isDrawerOpen, toggleDrawer } = useBaseTableShell()

  return (
    <div className={joinClassNames('base-table-header-toolbar', className)}>
      {search ? (
        <BaseSearchField
          className="base-table-header-toolbar__search"
          placeholder={search.placeholder ?? 'Search'}
          ariaLabel={search.placeholder ?? 'Search table'}
          value={search.value}
          onChange={(event) => search.onChange(event.target.value)}
        />
      ) : null}

      <span className="base-table-header-toolbar__divider" aria-hidden="true" />

      <div className="base-table-header-toolbar__actions">
        <button
          type="button"
          className="base-table-header-toolbar__icon-tool"
          aria-label="Apply Filters"
          aria-expanded={isDrawerOpen('filters')}
          onClick={() => toggleDrawer('filters')}
        >
          <Filter size={18} strokeWidth={2} aria-hidden="true" />
        </button>

        <button
          type="button"
          className="base-table-header-toolbar__icon-tool"
          aria-label="Apply groups"
          aria-expanded={isDrawerOpen('groups')}
          onClick={() => toggleDrawer('groups')}
        >
          <CircleCheck size={18} strokeWidth={2} aria-hidden="true" />
        </button>

        <button
          type="button"
          className="base-table-header-toolbar__icon-tool"
          aria-label="Table settings"
          aria-expanded={isDrawerOpen('settings')}
          onClick={() => toggleDrawer('settings')}
        >
          <Settings size={18} strokeWidth={2} aria-hidden="true" />
        </button>

        <div className="base-table-header-toolbar__split-cta">
          <button
            type="button"
            className="base-table-header-toolbar__split-cta-main"
            onClick={onPrimaryActionClick}
          >
            <Plus size={16} strokeWidth={2.5} aria-hidden="true" />
            <span>{primaryActionLabel}</span>
          </button>
          <button
            type="button"
            className="base-table-header-toolbar__split-cta-menu"
            aria-label={`${primaryActionLabel} options`}
            disabled
          >
            <ChevronDown size={16} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}
