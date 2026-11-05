import { useEffect, useMemo, useState } from 'react'
import type { PaginationResponse } from '@/shared/api/core/structures/PaginationResponse'
import type { BaseTableSortState } from '@/shared/types/app/components/structures/table/core/BaseTableTypes'
import { DEFAULT_BASE_TABLE_PAGE_SIZE } from '@/shared/types/app/components/structures/table/layout/footer/BaseTableFooterTypes'
import { filterRowsByQuickSearch } from '@/shared/utils/components/structures/table/core/filterRowsByQuickSearch'
import { filterVisibleColumns } from '@/shared/utils/components/structures/table/core/filterVisibleColumns'
import { getBaseTableCellValue } from '@/shared/utils/components/structures/table/core/getBaseTableCellValue'
import { getDefaultVisibleColumnIds } from '@/shared/utils/components/structures/table/core/getDefaultVisibleColumnIds'
import { getSortableColumnOptions } from '@/shared/utils/components/structures/table/core/getSortableColumnOptions'
import { tskDispatcher } from '@/shared/api/modules/tsk/dispatcher/TskDispatcher'
import { buildSprintTableColumns } from '@/features/tsk/sprint/buildSprintTableColumns'
import type { ResponseGetSprintRowType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/types/ResponseGetSprintRowType'

/**
 * Created at: 31/08/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: State hook for the sprint list table backed by GET getSprint.
 * Quick search filters the loaded page client-side until server-side search is available.
 */
export function useSprintList() {
  const allColumns = useMemo(() => buildSprintTableColumns(), [])
  const sortOptions = useMemo(() => getSortableColumnOptions(allColumns), [allColumns])
  const [visibleColumnIds, setVisibleColumnIds] = useState<readonly string[]>(() =>
    getDefaultVisibleColumnIds(allColumns),
  )
  const [searchQuery, setSearchQuery] = useState('')
  const [sort, setSort] = useState<BaseTableSortState | null>(() =>
    sortOptions[0]
      ? { columnId: sortOptions[0].id, direction: 'asc' }
      : null,
  )
  const [selectedRowIds, setSelectedRowIds] = useState<readonly string[]>([])
  const [pageSize, setPageSize] = useState(DEFAULT_BASE_TABLE_PAGE_SIZE)
  const [currentPage, setCurrentPage] = useState(1)
  const [rows, setRows] = useState<readonly ResponseGetSprintRowType[]>([])
  const [pagination, setPagination] = useState<PaginationResponse | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isActive = true

    void tskDispatcher
      .getSprints({
        page: currentPage,
        recordsPerPage: pageSize,
      })
      .then((result) => {
        if (!isActive) {
          return
        }

        setRows(result.data)
        setPagination(result.pagination)
      })
      .catch(() => {
        if (!isActive) {
          return
        }

        setRows([])
        setPagination(null)
      })
      .finally(() => {
        if (isActive) {
          setLoading(false)
        }
      })

    return () => {
      isActive = false
    }
  }, [currentPage, pageSize])

  const visibleColumns = useMemo(
    () => filterVisibleColumns(allColumns, visibleColumnIds),
    [allColumns, visibleColumnIds],
  )

  const filteredRows = useMemo(() => {
    const searchedRows = filterRowsByQuickSearch(rows, allColumns, searchQuery)

    if (!sort) {
      return searchedRows
    }

    const sortColumn = allColumns.find((column) => column.id === sort.columnId)

    if (!sortColumn) {
      return searchedRows
    }

    return [...searchedRows].sort((left, right) => {
      const leftValue = getBaseTableCellValue(left, sortColumn)
      const rightValue = getBaseTableCellValue(right, sortColumn)
      const leftText = leftValue == null ? '' : String(leftValue)
      const rightText = rightValue == null ? '' : String(rightValue)
      const comparison = leftText.localeCompare(rightText, undefined, {
        numeric: true,
        sensitivity: 'base',
      })

      return sort.direction === 'asc' ? comparison : -comparison
    })
  }, [allColumns, rows, searchQuery, sort])
  function handleVisibleColumnIdsChange(nextIds: readonly string[]) {
    if (nextIds.length === 0) {
      setVisibleColumnIds([allColumns[0]?.id].filter(Boolean) as readonly string[])
      return
    }

    setVisibleColumnIds(nextIds)
  }

  function handlePageChange(page: number) {
    setLoading(true)
    setCurrentPage(page)
  }

  function handlePageSizeChange(nextPageSize: number) {
    setLoading(true)
    setPageSize(nextPageSize)
    setCurrentPage(1)
  }

  return {
    allColumns,
    visibleColumns,
    visibleColumnIds,
    onVisibleColumnIdsChange: handleVisibleColumnIdsChange,
    rows: filteredRows,
    pagination,
    pageSize,
    loading,
    searchQuery,
    onSearchChange: setSearchQuery,
    sort,
    onSortChange: setSort,
    selectedRowIds,
    onSelectedRowIdsChange: setSelectedRowIds,
    onPageChange: handlePageChange,
    onPageSizeChange: handlePageSizeChange,
  }
}
