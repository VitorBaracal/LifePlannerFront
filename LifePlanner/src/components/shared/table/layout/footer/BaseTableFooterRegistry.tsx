import { BaseDropdown } from '@/components/core/dropdowns/BaseDropdown'
import { joinClassNames } from '@/shared/utils/components/core/joinClassNames'
import {
  DEFAULT_BASE_TABLE_PAGE_SIZE_OPTIONS,
  type BaseTableFooterRegistryProps,
} from '@/shared/types/app/components/shared/table/layout/footer/BaseTableFooterTypes'

/**
 * Created at: 01/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Left section of the data table footer — page-size registry and total results.
 */
export function BaseTableFooterRegistry({
  pagination,
  pageSize,
  pageSizeOptions = DEFAULT_BASE_TABLE_PAGE_SIZE_OPTIONS,
  onPageSizeChange,
  className,
}: BaseTableFooterRegistryProps) {
  const { totalRecords, recordsPerPage } = pagination
  const resolvedPageSize = pageSize ?? recordsPerPage
  const pageSizeDropdownOptions = pageSizeOptions.map((size) => ({
    id: String(size),
    label: String(size),
  }))

  return (
    <div
      className={joinClassNames('base-table-footer-registry', className)}
    >
      <span>Show</span>
      <BaseDropdown
        selectionMode="single"
        options={pageSizeDropdownOptions}
        value={String(resolvedPageSize)}
        onChange={(value) => onPageSizeChange(Number(value))}
        menuAlign="start"
        menuPlacement="top"
        showOptionIcons={false}
        showTriggerIcon={false}
        className="base-table-footer-registry__page-size"
        aria-label="Records per page"
      />
      <span>
        of {totalRecords} result{totalRecords === 1 ? '' : 's'}
      </span>
    </div>
  )
}
