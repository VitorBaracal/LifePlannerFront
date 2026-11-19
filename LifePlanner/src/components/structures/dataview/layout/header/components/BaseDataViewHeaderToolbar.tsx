import { BaseSearchField } from '@/components/core/inputs/BaseSearchField'
import { BaseDataViewHeaderDrawerTools } from '@/components/structures/dataview/layout/header/components/BaseDataViewHeaderDrawerTools'
import { BaseDataViewHeaderPrimaryAction } from '@/components/structures/dataview/layout/header/components/BaseDataViewHeaderPrimaryAction'
import { BaseDataViewPresentationSwitcher } from '@/components/structures/dataview/layout/header/components/BaseDataViewPresentationSwitcher'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { BaseDataViewHeaderToolbarProps } from '@/shared/types/app/components/structures/dataview/layout/BaseDataViewHeaderTypes'

/**
 * Created at: 18/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Toolbar for BaseDataView header — search, quick filter, view switcher, drawer tools, and primary action.
 */
export function BaseDataViewHeaderToolbar({
  toolbarAlign = 'end',
  quickFilter,
  search,
  presentation = 'table',
  presentations,
  onPresentationChange,
  hasActiveGroups = false,
  primaryActionLabel,
  onPrimaryActionClick,
  className,
}: BaseDataViewHeaderToolbarProps) {
  const dictionary = useAppDictionary()

  return (
    <div
      className={joinClassNames(
        'base-data-view-header-toolbar',
        toolbarAlign === 'start' && 'base-data-view-header-toolbar--start',
        className,
      )}
    >
      <div className="base-data-view-header-toolbar__leading">
        {search ? (
          <BaseSearchField
            className="base-data-view-header-toolbar__search"
            placeholder={search.placeholder ?? dictionary(EnumAppDictionary.structures.DATAVIEW_SEARCH)}
            ariaLabel={search.placeholder ?? dictionary(EnumAppDictionary.structures.DATAVIEW_SEARCH_RECORDS)}
            value={search.value}
            onChange={(event) => search.onChange(event.target.value)}
          />
        ) : null}

        {search && quickFilter ? (
          <span className="base-data-view-header-toolbar__divider" aria-hidden="true" />
        ) : null}

        {quickFilter ? (
          <div className="base-data-view-header-toolbar__quick-filter">{quickFilter}</div>
        ) : null}
      </div>

      <div className="base-data-view-header-toolbar__actions">
        {onPresentationChange ? (
          <BaseDataViewPresentationSwitcher
            value={presentation}
            presentations={presentations}
            onChange={onPresentationChange}
          />
        ) : null}

        {onPresentationChange ? (
          <span className="base-data-view-header-toolbar__divider" aria-hidden="true" />
        ) : null}

        <BaseDataViewHeaderDrawerTools
          presentation={presentation}
          hasActiveGroups={hasActiveGroups}
        />
        {onPrimaryActionClick ? (
          <span className="base-data-view-header-toolbar__divider" aria-hidden="true" />
        ) : null}
        {onPrimaryActionClick ? (
          <BaseDataViewHeaderPrimaryAction
            label={primaryActionLabel ?? dictionary(EnumAppDictionary.structures.DATAVIEW_NEW_ITEM)}
            onClick={onPrimaryActionClick}
          />
        ) : null}
      </div>
    </div>
  )
}
