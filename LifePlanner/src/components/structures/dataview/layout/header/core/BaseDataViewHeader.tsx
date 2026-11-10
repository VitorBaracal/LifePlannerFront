import { BaseDataViewHeaderToolbar } from '@/components/structures/dataview/layout/header/components/BaseDataViewHeaderToolbar'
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
  primaryActionLabel = 'New item',
  onPrimaryActionClick,
  className,
}: BaseDataViewHeaderProps) {
  return (
    <div className={joinClassNames('base-data-view-header', className)}>
      <div className="base-data-view-header__title">{title}</div>

      <BaseDataViewHeaderToolbar
        search={search}
        presentation={presentation}
        onPresentationChange={onPresentationChange}
        hasActiveGroups={hasActiveGroups}
        primaryActionLabel={primaryActionLabel}
        onPrimaryActionClick={onPrimaryActionClick}
      />
    </div>
  )
}
