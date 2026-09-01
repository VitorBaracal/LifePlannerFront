import { joinClassNames } from '@/shared/utils/components/core/joinClassNames'
import { BaseTableHeaderToolbar } from '@/components/shared/table/layout/header/BaseTableHeaderToolbar'
import type { BaseTableHeaderProps } from '@/shared/types/app/components/shared/table/layout/header/BaseTableHeaderTypes'

/**
 * Created at: 31/08/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Header slot for data table screens — title label and toolbar.
 */
export function BaseTableHeader({
  title,
  search,
  primaryActionLabel = 'New item',
  onPrimaryActionClick,
  className,
}: BaseTableHeaderProps) {
  return (
    <div className={joinClassNames('base-table-header', className)}>
      <div className="base-table-header__title">{title}</div>

      <BaseTableHeaderToolbar
        search={search}
        primaryActionLabel={primaryActionLabel}
        onPrimaryActionClick={onPrimaryActionClick}
      />
    </div>
  )
}
