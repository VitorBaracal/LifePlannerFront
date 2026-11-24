import { useEffect, useState } from 'react'
import { tskDispatcher } from '@/shared/api/modules/tsk/dispatcher/TskDispatcher'
import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'
import type { BaseTableFilterValues } from '@/shared/types/app/components/structures/table/layout/panels/filters/BaseTableFiltersPanelTypes'

/**
 * Created at: 16/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Loads the tasks of one sprint through the sprint filter.
 */

const SPRINT_TASK_PAGE_SIZE = 100
const EMPTY_FILTERS: BaseTableFilterValues = {}

type SprintTasksState = {
  readonly sprintId: number
  readonly filtersKey: string
  readonly tasks: readonly ResponseGetTaskRowType[]
}

/**
 * Tasks whose sprint id matches. Extra filters narrow that sprint and never replace it.
 * `replace` updates one row after it is finished or reopened.
 */
export function useSprintTasks(sprintId: number | null, filters: BaseTableFilterValues = EMPTY_FILTERS) {
  const filtersKey = JSON.stringify(filters)
  const [state, setState] = useState<SprintTasksState | null>(null)

  useEffect(() => {
    if (sprintId == null) {
      return
    }

    const abortController = new AbortController()
    let isActive = true

    void tskDispatcher
      .getTasks(
        {
          currentPage: 1,
          recordsPerPage: SPRINT_TASK_PAGE_SIZE,
          filters: { ...filters, sprint: [String(sprintId)] },
        },
        { signal: abortController.signal },
      )
      .then((result) => {
        if (isActive) {
          setState({ sprintId, filtersKey, tasks: result.data })
        }
      })
      .catch(() => {
        if (isActive) {
          setState({ sprintId, filtersKey, tasks: [] })
        }
      })

    return () => {
      isActive = false
      abortController.abort()
    }
  }, [filters, filtersKey, sprintId])

  const current =
    state?.sprintId === sprintId && state.filtersKey === filtersKey ? state : null

  function replace(next: Omit<ResponseGetTaskRowType, 'tags'>) {
    setState((previous) => {
      if (previous == null || previous.sprintId !== sprintId || previous.filtersKey !== filtersKey) {
        return previous
      }

      return {
        ...previous,
        tasks: previous.tasks.map((task) => (task.id === next.id ? { ...task, ...next } : task)),
      }
    })
  }

  return {
    tasks: current?.tasks ?? [],
    loading: sprintId != null && current == null,
    replace,
  }
}
