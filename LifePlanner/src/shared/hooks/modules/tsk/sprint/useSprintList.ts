import { useEffect, useMemo, useState } from 'react'
import type { PaginationResponse } from '@/shared/api/core/structures/PaginationResponse'
import type { WebServiceFilterStructureDataType } from '@/shared/types/api/core/structures/WebServiceFilterFieldDefinitionType'
import type { BaseTableSortState } from '@/shared/types/app/components/structures/table/core/BaseTableTypes'
import type { BaseTableFilterValues } from '@/shared/types/app/components/structures/table/layout/panels/filters/BaseTableFiltersPanelTypes'
import { DEFAULT_BASE_TABLE_PAGE_SIZE } from '@/shared/types/app/components/structures/table/layout/footer/BaseTableFooterTypes'
import { buildSprintTableColumns } from '@/shared/utils/modules/tsk/sprint/buildSprintTableColumns'
import { filterRowsByQuickSearch } from '@/shared/utils/components/structures/table/core/filterRowsByQuickSearch'
import { filterVisibleColumns } from '@/shared/utils/components/structures/table/core/filterVisibleColumns'
import { getDefaultVisibleColumnIds } from '@/shared/utils/components/structures/table/core/getDefaultVisibleColumnIds'
import { hasActiveBaseTableFilterValues } from '@/shared/utils/components/structures/table/layout/panels/filters/baseTableFilterValueHelpers'
import { tskDispatcher } from '@/shared/api/modules/tsk/dispatcher/TskDispatcher'
import { isSprintPriority, type SprintPriority } from '@/shared/enums/app/modules/tsk/EnumSprintPriority'
import { isSprintStatus, type SprintStatus } from '@/shared/enums/app/modules/tsk/EnumSprintStatus'
import { EnumSprintTableColumn } from '@/shared/enums/app/modules/tsk/EnumSprintTableColumnRegistry'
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
  const [visibleColumnIds, setVisibleColumnIds] = useState<readonly string[]>(() =>
    getDefaultVisibleColumnIds(allColumns),
  )
  const [searchQuery, setSearchQuery] = useState('')
  const [sort, setSort] = useState<BaseTableSortState | null>({
    columnId: EnumSprintTableColumn.DUE_DATE,
    direction: 'asc',
  })
  const [selectedRowIds, setSelectedRowIds] = useState<readonly string[]>([])
  const [pageSize, setPageSize] = useState(DEFAULT_BASE_TABLE_PAGE_SIZE)
  const [currentPage, setCurrentPage] = useState(1)
  const [rows, setRows] = useState<readonly ResponseGetSprintRowType[]>([])
  const [pagination, setPagination] = useState<PaginationResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [filterStructure, setFilterStructure] = useState<WebServiceFilterStructureDataType | null>(
    null,
  )
  const [structureLoading, setStructureLoading] = useState(true)
  const [draftFilters, setDraftFilters] = useState<BaseTableFilterValues>({})
  const [appliedFilters, setAppliedFilters] = useState<BaseTableFilterValues>({})
  const [requestId, setRequestId] = useState(0)
  const [collectionTotal, setCollectionTotal] = useState<number | null>(null)

  useEffect(() => {
    const abortController = new AbortController()
    let isActive = true

    void tskDispatcher
      .getSprintFilterStructure(
        {
          currentPage: 1,
          recordsPerPage: 1,
        },
        { signal: abortController.signal },
      )
      .then((result) => {
        if (!isActive) {
          return
        }

        setFilterStructure(result.data)
      })
      .catch(() => {
        if (!isActive) {
          return
        }

        setFilterStructure(null)
      })
      .finally(() => {
        if (isActive) {
          setStructureLoading(false)
        }
      })

    return () => {
      isActive = false
      abortController.abort()
    }
  }, [])

  useEffect(() => {
    const abortController = new AbortController()
    let isActive = true

    setLoading(true)

    void tskDispatcher
      .getSprints(
        {
          currentPage,
          recordsPerPage: pageSize,
          filters: hasActiveBaseTableFilterValues(appliedFilters) ? appliedFilters : undefined,
        },
        { signal: abortController.signal },
      )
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
      abortController.abort()
    }
  }, [appliedFilters, currentPage, pageSize, requestId])

  const visibleColumns = useMemo(
    () => filterVisibleColumns(allColumns, visibleColumnIds),
    [allColumns, visibleColumnIds],
  )

  const filteredRows = useMemo(
    () => filterRowsByQuickSearch(rows, allColumns, searchQuery),
    [allColumns, rows, searchQuery],
  )

  const filtersActive = hasActiveBaseTableFilterValues(appliedFilters)

  useEffect(() => {
    if (!filtersActive) {
      setCollectionTotal(null)
      return
    }

    const abortController = new AbortController()
    let isActive = true

    void tskDispatcher
      .countSprints(undefined, { signal: abortController.signal })
      .then((total) => {
        if (isActive) {
          setCollectionTotal(total)
        }
      })
      .catch(() => {
        if (isActive) {
          setCollectionTotal(null)
        }
      })

    return () => {
      isActive = false
      abortController.abort()
    }
  }, [filtersActive, requestId])

  function handleVisibleColumnIdsChange(nextIds: readonly string[]) {
    if (nextIds.length === 0) {
      setVisibleColumnIds([allColumns[0]?.id].filter(Boolean) as readonly string[])
      return
    }

    setVisibleColumnIds(nextIds)
  }

  function handlePageChange(page: number) {
    setCurrentPage(page)
  }

  function handlePageSizeChange(nextPageSize: number) {
    setPageSize(nextPageSize)
    setCurrentPage(1)
  }

  function handleApplyFilters() {
    setAppliedFilters(draftFilters)
    setCurrentPage(1)
  }

  function handleClearFilters() {
    setDraftFilters({})
    setAppliedFilters({})
    setCurrentPage(1)
  }

  function handleQuickFilterChange(field: 'status' | 'priority', values: readonly string[]) {
    const nextFilters = { ...appliedFilters }

    if (values.length === 0) {
      delete nextFilters[field]
    } else {
      nextFilters[field] = values
    }

    setDraftFilters(nextFilters)
    setAppliedFilters(nextFilters)
    setCurrentPage(1)
  }

  function handleClearAppliedFilter(field: string) {
    const nextFilters = { ...appliedFilters }
    delete nextFilters[field]
    setDraftFilters(nextFilters)
    setAppliedFilters(nextFilters)
    setCurrentPage(1)
  }

  const statusFilter = (appliedFilters.status ?? []).filter(isSprintStatus)
  const priorityFilter = (appliedFilters.priority ?? []).filter(isSprintPriority)

  function replaceRow(next: ResponseGetSprintRowType) {
    setRows((current) => current.map((row) => (row.id === next.id ? next : row)))
  }

  function removeRow(id: number) {
    setRows((current) => current.filter((row) => row.id !== id))
    setPagination((current) =>
      current == null
        ? current
        : { ...current, totalRecords: Math.max(0, current.totalRecords - 1) },
    )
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
    filterStructure,
    structureLoading,
    draftFilters,
    onDraftFiltersChange: setDraftFilters,
    onApplyFilters: handleApplyFilters,
    onClearFilters: handleClearFilters,
    appliedFilters,
    collectionTotal,
    revision: requestId,
    statusFilter,
    priorityFilter,
    onStatusFilterChange: (statuses: readonly SprintStatus[]) =>
      handleQuickFilterChange('status', statuses),
    onPriorityFilterChange: (priorities: readonly SprintPriority[]) =>
      handleQuickFilterChange('priority', priorities),
    onClearAppliedFilter: handleClearAppliedFilter,
    hasAppliedFilters: filtersActive,
    replaceRow,
    removeRow,
    reload: () => setRequestId((current) => current + 1),
  }
}
