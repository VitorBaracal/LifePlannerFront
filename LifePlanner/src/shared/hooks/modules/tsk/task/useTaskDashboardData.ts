import { useEffect, useState } from 'react'
import { tskDispatcher } from '@/shared/api/modules/tsk/dispatcher/TskDispatcher'
import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'
import { collectWebServicePages } from '@/shared/utils/api/core/collectWebServicePages'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Loads the tasks the dashboard aggregates. The API filters dates only from a minimum, so the grouping runs on the client.
 */

const DASHBOARD_PAGE_SIZE = 100
const DASHBOARD_MAX_PAGES = 10

/**
 * Fetches up to ten pages of tasks while the dashboard tab is open.
 */
export function useTaskDashboardData(enabled: boolean, revision: number) {
  const [tasks, setTasks] = useState<readonly ResponseGetTaskRowType[]>([])
  const [truncated, setTruncated] = useState(false)
  const [loadedRevision, setLoadedRevision] = useState<number | null>(null)

  useEffect(() => {
    if (!enabled) {
      return
    }

    const abortController = new AbortController()
    let isActive = true

    void collectWebServicePages(
      (currentPage) =>
        tskDispatcher.getTasks(
          { currentPage, recordsPerPage: DASHBOARD_PAGE_SIZE },
          { signal: abortController.signal },
        ),
      DASHBOARD_MAX_PAGES,
    )
      .then((result) => {
        if (isActive) {
          setTasks(result.rows)
          setTruncated(result.truncated)
        }
      })
      .catch(() => {
        if (isActive) {
          setTasks([])
          setTruncated(false)
        }
      })
      .finally(() => {
        if (isActive) {
          setLoadedRevision(revision)
        }
      })

    return () => {
      isActive = false
      abortController.abort()
    }
  }, [enabled, revision])

  function replaceTask(next: Omit<ResponseGetTaskRowType, 'tags'>) {
    setTasks((current) =>
      current.map((task) => (task.id === next.id ? { ...next, tags: task.tags } : task)),
    )
  }

  return { tasks, truncated, loading: loadedRevision !== revision, replaceTask }
}
