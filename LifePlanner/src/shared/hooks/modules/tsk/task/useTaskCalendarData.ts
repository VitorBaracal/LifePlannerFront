import { useEffect, useMemo, useState } from 'react'
import { tskDispatcher } from '@/shared/api/modules/tsk/dispatcher/TskDispatcher'
import { isSprintPriority, type SprintPriority } from '@/shared/enums/app/modules/tsk/EnumSprintPriority'
import { isTaskStatus, type TaskStatus } from '@/shared/enums/app/modules/tsk/EnumTaskStatus'
import type { WebServiceFilterStructureDataType } from '@/shared/types/api/core/structures/WebServiceFilterFieldDefinitionType'
import type { BaseTableFilterValues } from '@/shared/types/app/components/structures/table/layout/panels/filters/BaseTableFiltersPanelTypes'
import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'
import { collectWebServicePages } from '@/shared/utils/api/core/collectWebServicePages'
import { filterRowsByQuickSearch } from '@/shared/utils/components/structures/table/core/filterRowsByQuickSearch'
import { hasActiveBaseTableFilterValues } from '@/shared/utils/components/structures/table/layout/panels/filters/baseTableFilterValueHelpers'
import { buildTaskTableColumns } from '@/shared/utils/modules/tsk/task/buildTaskTableColumns'
import { filterTaskCalendarRows } from '@/shared/utils/modules/tsk/task/taskCalendarHelpers'

/**
 * Created at: 01/12/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Loads tasks for the calendar. Fetches paged rows without grid pagination and filters client-side.
 */

const CALENDAR_PAGE_SIZE = 100
const CALENDAR_MAX_PAGES = 20

export type TaskCalendarQuickFilterField = 'status' | 'priority' | 'sprint'

export function useTaskCalendarData() {
  const allColumns = useMemo(() => buildTaskTableColumns(), [])
  const [searchQuery, setSearchQuery] = useState('')
  const [rows, setRows] = useState<readonly ResponseGetTaskRowType[]>([])
  const [loading, setLoading] = useState(true)
  const [truncated, setTruncated] = useState(false)
  const [filterStructure, setFilterStructure] = useState<WebServiceFilterStructureDataType | null>(
    null,
  )
  const [structureLoading, setStructureLoading] = useState(true)
  const [draftFilters, setDraftFilters] = useState<BaseTableFilterValues>({})
  const [appliedFilters, setAppliedFilters] = useState<BaseTableFilterValues>({})
  const [requestId, setRequestId] = useState(0)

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

    void collectWebServicePages(
      (currentPage) =>
        tskDispatcher.getTasks(
          {
            currentPage,
            recordsPerPage: CALENDAR_PAGE_SIZE,
            filters: hasActiveBaseTableFilterValues(appliedFilters) ? appliedFilters : undefined,
          },
          { signal: abortController.signal },
        ),
      CALENDAR_MAX_PAGES,
    )
      .then((result) => {
        if (isActive) {
          setRows(result.rows)
          setTruncated(result.truncated)
        }
      })
      .catch((error: unknown) => {
        if (!isActive) {
          return
        }

        const aborted =
          (error instanceof DOMException && error.name === 'AbortError') ||
          (typeof error === 'object' &&
            error != null &&
            'name' in error &&
            (error as { name?: string }).name === 'AbortError')

        if (aborted) {
          return
        }

        setRows([])
        setTruncated(false)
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
  }, [appliedFilters, requestId])

  const searchedRows = useMemo(
    () => filterRowsByQuickSearch(rows, allColumns, searchQuery),
    [allColumns, rows, searchQuery],
  )

  const statusFilter = (appliedFilters.status ?? []).filter(isTaskStatus)
  const hideClosed = statusFilter.length === 0

  const datedRows = useMemo(() => filterTaskCalendarRows(searchedRows, false), [searchedRows])

  const calendarRows = useMemo(
    () => (hideClosed ? filterTaskCalendarRows(searchedRows, true) : datedRows),
    [datedRows, hideClosed, searchedRows],
  )

  function applyFilters(nextFilters: BaseTableFilterValues) {
    setAppliedFilters(nextFilters)
    setDraftFilters(nextFilters)
  }

  function handleQuickFilterChange(field: TaskCalendarQuickFilterField, values: readonly string[]) {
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
  }

  return {
    rows: calendarRows,
    total: datedRows.length,
    loading,
    truncated,
    searchQuery,
    onSearchChange: setSearchQuery,
    filterStructure,
    structureLoading,
    draftFilters,
    onDraftFiltersChange: setDraftFilters,
    onApplyFilters: () => applyFilters(draftFilters),
    appliedFilters,
    statusFilter,
    priorityFilter: (appliedFilters.priority ?? []).filter(isSprintPriority),
    sprintFilter: appliedFilters.sprint ?? [],
    onStatusFilterChange: (statuses: readonly TaskStatus[]) =>
      handleQuickFilterChange('status', statuses),
    onPriorityFilterChange: (priorities: readonly SprintPriority[]) =>
      handleQuickFilterChange('priority', priorities),
    onSprintFilterChange: (sprints: readonly string[]) => handleQuickFilterChange('sprint', sprints),
    onClearAppliedFilter: handleClearAppliedFilter,
    onClearFilters: () => applyFilters({}),
    replaceRow,
    removeRow,
    reload: () => setRequestId((current) => current + 1),
  }
}