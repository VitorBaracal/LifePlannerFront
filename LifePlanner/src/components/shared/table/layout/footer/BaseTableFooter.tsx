import { joinClassNames } from '@/shared/utils/components/core/joinClassNames'
import { BaseTableFooterPagination } from '@/components/shared/table/layout/footer/BaseTableFooterPagination'
import { BaseTableFooterRegistry } from '@/components/shared/table/layout/footer/BaseTableFooterRegistry'
import {
  DEFAULT_BASE_TABLE_PAGE_SIZE_OPTIONS,
  type BaseTableFooterProps,
} from '@/shared/types/app/components/shared/table/layout/footer/BaseTableFooterTypes'

/**
 * Created at: 31/08/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Footer slot for data table screens — registry on the left and pagination on the right.
 */
export function BaseTableFooter({
  pagination,
  pageSize,
  pageSizeOptions = DEFAULT_BASE_TABLE_PAGE_SIZE_OPTIONS,
  onPageChange,
  onPageSizeChange,
  className,
}: BaseTableFooterProps) {
  return (
    <div className={joinClassNames('base-table-footer', className)}>
      <BaseTableFooterRegistry
        pagination={pagination}
        pageSize={pageSize}
        pageSizeOptions={pageSizeOptions}
        onPageSizeChange={onPageSizeChange}
      />

      <BaseTableFooterPagination
        pagination={pagination}
        onPageChange={onPageChange}
      />
    </div>
  )
}
