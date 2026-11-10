import { BaseSearchField } from '@/components/core/inputs/BaseSearchField'
import { BaseDataViewHeaderDrawerTools } from '@/components/structures/dataview/layout/header/components/BaseDataViewHeaderDrawerTools'
import { BaseDataViewHeaderPrimaryAction } from '@/components/structures/dataview/layout/header/components/BaseDataViewHeaderPrimaryAction'
import { BaseDataViewPresentationSwitcher } from '@/components/structures/dataview/layout/header/components/BaseDataViewPresentationSwitcher'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { BaseDataViewHeaderToolbarProps } from '@/shared/types/app/components/structures/dataview/layout/BaseDataViewHeaderTypes'

/**
 * Created at: 18/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Toolbar for BaseDataView header — composes search, view switcher, drawer tools, and primary action.
 */
export function BaseDataViewHeaderToolbar({
  search,
  presentation = 'table',
  onPresentationChange,
  hasActiveGroups = false,
  primaryActionLabel = 'New item',
  onPrimaryActionClick,
  className,
}: BaseDataViewHeaderToolbarProps) {
  return (
    <div className={joinClassNames('base-data-view-header-toolbar', className)}>
      {search ? (
        <BaseSearchField
          className="base-data-view-header-toolbar__search"
          placeholder={search.placeholder ?? 'Search'}
          ariaLabel={search.placeholder ?? 'Search records'}
          value={search.value}
          onChange={(event) => search.onChange(event.target.value)}
        />
      ) : null}

      {search ? (
        <span className="base-data-view-header-toolbar__divider" aria-hidden="true" />
      ) : null}

      <div className="base-data-view-header-toolbar__actions">
        {onPresentationChange ? (
          <BaseDataViewPresentationSwitcher
            value={presentation}
            onChange={onPresentationChange}
          />
        ) : null}

        <BaseDataViewHeaderDrawerTools
          presentation={presentation}
          hasActiveGroups={hasActiveGroups}
        />
        <BaseDataViewHeaderPrimaryAction
          label={primaryActionLabel}
          onClick={onPrimaryActionClick}
        />
      </div>
    </div>
  )
}
