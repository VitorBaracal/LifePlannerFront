import { BaseDataViewHeaderToolbar } from '@/components/structures/dataview/layout/header/components/BaseDataViewHeaderToolbar'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { BaseDataViewHeaderProps } from '@/shared/types/app/components/structures/dataview/layout/BaseDataViewHeaderTypes'

/**
 * Created at: 18/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Header slot for BaseDataView — title label and toolbar.
 */
export function BaseDataViewHeader({
  title,
  search,
  presentation,
  onPresentationChange,
  hasActiveGroups = false,
  primaryActionLabel,
  onPrimaryActionClick,
  className,
}: BaseDataViewHeaderProps) {
  const dictionary = useAppDictionary()

  return (
    <div className={joinClassNames('base-data-view-header', className)}>
      <div className="base-data-view-header__title">{title}</div>

      <BaseDataViewHeaderToolbar
        search={search}
        presentation={presentation}
        onPresentationChange={onPresentationChange}
        hasActiveGroups={hasActiveGroups}
        primaryActionLabel={primaryActionLabel ?? dictionary(EnumAppDictionary.structures.DATAVIEW_NEW_ITEM)}
        onPrimaryActionClick={onPrimaryActionClick}
      />
    </div>
  )
}
