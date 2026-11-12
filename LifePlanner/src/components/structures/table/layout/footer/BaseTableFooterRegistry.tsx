import { BaseDropdown } from '@/components/core/dropdowns/BaseDropdown'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import {
  DEFAULT_BASE_TABLE_PAGE_SIZE_OPTIONS,
  type BaseTableFooterRegistryProps,
} from '@/shared/types/app/components/structures/table/layout/footer/BaseTableFooterTypes'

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
  const dictionary = useAppDictionary()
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
      <span>{dictionary(EnumAppDictionary.structures.TABLE_SHOW)}</span>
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
        aria-label={dictionary(EnumAppDictionary.structures.TABLE_PAGE_SIZE)}
      />
      <span>
        {dictionary(
          totalRecords === 1
            ? EnumAppDictionary.structures.TABLE_RESULTS_ONE
            : EnumAppDictionary.structures.TABLE_RESULTS_MANY,
          { count: String(totalRecords) },
        )}
      </span>
    </div>
  )
}
