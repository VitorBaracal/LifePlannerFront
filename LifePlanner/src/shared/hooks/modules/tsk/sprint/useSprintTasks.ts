import { useEffect, useState } from 'react'
import { tskDispatcher } from '@/shared/api/modules/tsk/dispatcher/TskDispatcher'
import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'

/**
 * Created at: 16/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Loads the tasks of one sprint through the sprint filter.
 */

const SPRINT_TASK_PAGE_SIZE = 100

/**
 * Tasks whose sprint id matches. Does not load tasks from other sprints.
 */
export function useSprintTasks(sprintId: number | null) {
  const [tasks, setTasks] = useState<readonly ResponseGetTaskRowType[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (sprintId == null) {
      setTasks([])
      setLoading(false)
      return
    }

    const abortController = new AbortController()
    let isActive = true

    setLoading(true)

    void tskDispatcher
      .getTasks(
        {
          currentPage: 1,
          recordsPerPage: SPRINT_TASK_PAGE_SIZE,
          filters: { sprint: [String(sprintId)] },
        },
        { signal: abortController.signal },
      )
      .then((result) => {
        if (!isActive) {
          return
        }

        setTasks(result.data)
      })
      .catch(() => {
        if (!isActive) {
          return
        }

        setTasks([])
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
  }, [sprintId])

  return { tasks, loading }
}
