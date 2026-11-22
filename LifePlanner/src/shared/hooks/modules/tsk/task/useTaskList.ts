import { useEffect, useMemo, useState } from 'react'
import type { PaginationResponse } from '@/shared/api/core/structures/PaginationResponse'
import type { WebServiceFilterStructureDataType } from '@/shared/types/api/core/structures/WebServiceFilterFieldDefinitionType'
import type { BaseTableSortState } from '@/shared/types/app/components/structures/table/core/BaseTableTypes'
import type { BaseTableFilterValues } from '@/shared/types/app/components/structures/table/layout/panels/filters/BaseTableFiltersPanelTypes'
import { DEFAULT_BASE_TABLE_PAGE_SIZE } from '@/shared/types/app/components/structures/table/layout/footer/BaseTableFooterTypes'
import { filterRowsByQuickSearch } from '@/shared/utils/components/structures/table/core/filterRowsByQuickSearch'
import { hasActiveBaseTableFilterValues } from '@/shared/utils/components/structures/table/layout/panels/filters/baseTableFilterValueHelpers'
import { tskDispatcher } from '@/shared/api/modules/tsk/dispatcher/TskDispatcher'
import { isSprintPriority, type SprintPriority } from '@/shared/enums/app/modules/tsk/EnumSprintPriority'
import { isTaskStatus, type TaskStatus } from '@/shared/enums/app/modules/tsk/EnumTaskStatus'
import { EnumTaskTableColumn } from '@/shared/enums/app/modules/tsk/EnumTaskTableColumnRegistry'
import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'
import { buildTaskTableColumns } from '@/shared/utils/modules/tsk/task/buildTaskTableColumns'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: State hook for the task collection backed by GET getTask.
 * Quick search filters the loaded page client-side until server-side search is available.
 */

export type TaskQuickFilterField = 'status' | 'priority' | 'sprint'

export function useTaskList() {
  const allColumns = useMemo(() => buildTaskTableColumns(), [])
  const [searchQuery, setSearchQuery] = useState('')
  const [sort, setSort] = useState<BaseTableSortState | null>({
    columnId: EnumTaskTableColumn.DUE_DATE,
    direction: 'asc',
  })
  const [selectedRowIds, setSelectedRowIds] = useState<readonly string[]>([])
  const [pageSize, setPageSize] = useState(DEFAULT_BASE_TABLE_PAGE_SIZE)
  const [currentPage, setCurrentPage] = useState(1)
  const [rows, setRows] = useState<readonly ResponseGetTaskRowType[]>([])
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
      .getTaskFilterStructure(
        { currentPage: 1, recordsPerPage: 1 },
        { signal: abortController.signal },
      )
      .then((result) => {
        if (isActive) {
          setFilterStructure(result.data)
        }
      })
      .catch(() => {
        if (isActive) {
          setFilterStructure(null)
        }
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
      .getTasks(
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
      .countTasks({}, { signal: abortController.signal })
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

  function applyFilters(nextFilters: BaseTableFilterValues) {
    setDraftFilters(nextFilters)
    setAppliedFilters(nextFilters)
    setCurrentPage(1)
  }

  function handlePageSizeChange(nextPageSize: number) {
    setPageSize(nextPageSize)
    setCurrentPage(1)
  }

  function handleQuickFilterChange(field: TaskQuickFilterField, values: readonly string[]) {
    const nextFilters = { ...appliedFilters }

    if (values.length === 0) {
      delete nextFilters[field]
    } else {
      nextFilters[field] = values
    }

    applyFilters(nextFilters)
  }

  function handleClearAppliedFilter(field: string) {
    const nextFilters = { ...appliedFilters }
    delete nextFilters[field]
    applyFilters(nextFilters)
  }

  function replaceRow(next: Omit<ResponseGetTaskRowType, 'tags'>) {
    setRows((current) =>
      current.map((row) => (row.id === next.id ? { ...next, tags: row.tags } : row)),
    )
  }

  function removeRow(id: number) {
    setRows((current) => current.filter((row) => row.id !== id))
    setSelectedRowIds((current) => current.filter((rowId) => rowId !== String(id)))
    setPagination((current) =>
      current == null
        ? current
        : { ...current, totalRecords: Math.max(0, current.totalRecords - 1) },
    )
  }

  return {
    allColumns,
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
    onPageChange: setCurrentPage,
    onPageSizeChange: handlePageSizeChange,
    filterStructure,
    structureLoading,
    draftFilters,
    onDraftFiltersChange: setDraftFilters,
    onApplyFilters: () => applyFilters(draftFilters),
    onClearFilters: () => applyFilters({}),
    appliedFilters,
    collectionTotal,
    statusFilter: (appliedFilters.status ?? []).filter(isTaskStatus),
    priorityFilter: (appliedFilters.priority ?? []).filter(isSprintPriority),
    sprintFilter: appliedFilters.sprint ?? [],
    onStatusFilterChange: (statuses: readonly TaskStatus[]) =>
      handleQuickFilterChange('status', statuses),
    onPriorityFilterChange: (priorities: readonly SprintPriority[]) =>
      handleQuickFilterChange('priority', priorities),
    onSprintFilterChange: (sprints: readonly string[]) => handleQuickFilterChange('sprint', sprints),
    onClearAppliedFilter: handleClearAppliedFilter,
    replaceRow,
    removeRow,
    reload: () => setRequestId((current) => current + 1),
  }
}
