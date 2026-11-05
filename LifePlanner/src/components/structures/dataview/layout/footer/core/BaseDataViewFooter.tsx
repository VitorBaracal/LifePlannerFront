import { BaseDataViewFooterPagination } from '@/components/structures/dataview/layout/footer/components/BaseDataViewFooterPagination'
import { BaseDataViewFooterRegistry } from '@/components/structures/dataview/layout/footer/components/BaseDataViewFooterRegistry'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import {
  DEFAULT_BASE_TABLE_PAGE_SIZE_OPTIONS,
  type BaseTableFooterProps,
} from '@/shared/types/app/components/structures/table/layout/footer/BaseTableFooterTypes'

/**
 * Created at: 18/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Footer slot for BaseDataView — registry on the left and pagination on the right.
 */
export function BaseDataViewFooter({
  pagination,
  pageSize,
  pageSizeOptions = DEFAULT_BASE_TABLE_PAGE_SIZE_OPTIONS,
  onPageChange,
  onPageSizeChange,
  className,
}: BaseTableFooterProps) {
  return (
    <div className={joinClassNames('base-data-view-footer', className)}>
      <BaseDataViewFooterRegistry
        pagination={pagination}
        pageSize={pageSize}
        pageSizeOptions={pageSizeOptions}
        onPageSizeChange={onPageSizeChange}
      />

      <BaseDataViewFooterPagination
        pagination={pagination}
        onPageChange={onPageChange}
      />
    </div>
  )
}
