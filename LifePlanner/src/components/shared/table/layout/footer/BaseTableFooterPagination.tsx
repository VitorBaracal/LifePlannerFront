import { ChevronLeft, ChevronRight } from 'lucide-react'
import { BaseButton } from '@/components/core/buttons/BaseButton'
import { BaseIconButton } from '@/components/core/buttons/BaseIconButton'
import type { BaseTableFooterPaginationProps } from '@/shared/types/app/components/shared/table/layout/footer/BaseTableFooterTypes'
import { joinClassNames } from '@/shared/utils/components/core/joinClassNames'
import { buildVisiblePages } from '@/shared/utils/components/shared/table/layout/footer/buildVisiblePages'

/**
 * Created at: 01/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Right section of the data table footer — page navigation controls.
 */
export function BaseTableFooterPagination({
  pagination,
  onPageChange,
  className,
}: BaseTableFooterPaginationProps) {
  const { currentPage, totalPages } = pagination
  const canGoPrevious = currentPage > 1
  const canGoNext = currentPage < totalPages
  const visiblePages = buildVisiblePages(currentPage, totalPages)

  return (
    <div className={joinClassNames('base-table-footer-pagination', className)}>
      <BaseIconButton
        ariaLabel="Previous page"
        className="base-table-footer-pagination__nav"
        disabled={!canGoPrevious}
        onClick={() => onPageChange(currentPage - 1)}
      >
        <ChevronLeft size={16} strokeWidth={2} />
      </BaseIconButton>

      {visiblePages.map((page, index) =>
        page === 'ellipsis' ? (
          <span
            key={`ellipsis-${index}`}
            className="base-table-footer-pagination__ellipsis"
          >
            ...
          </span>
        ) : (
          <BaseButton
            key={page}
            variant="secondary"
            className={joinClassNames(
              'base-table-footer-pagination__page',
              page === currentPage && 'base-table-footer-pagination__page--active',
            )}
            onClick={() => onPageChange(page)}
          >
            {page}
          </BaseButton>
        ),
      )}

      <BaseIconButton
        ariaLabel="Next page"
        className="base-table-footer-pagination__nav"
        disabled={!canGoNext}
        onClick={() => onPageChange(currentPage + 1)}
      >
        <ChevronRight size={16} strokeWidth={2} />
      </BaseIconButton>
    </div>
  )
}
