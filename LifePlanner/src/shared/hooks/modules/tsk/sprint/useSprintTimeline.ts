import { useEffect, useState } from 'react'
import { tskDispatcher } from '@/shared/api/modules/tsk/dispatcher/TskDispatcher'
import type { ResponseGetSprintRowType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/types/ResponseGetSprintRowType'

/**
 * Created at: 18/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Loads the sprint rows drawn on the timeline, independent of the overview page.
 */

const TIMELINE_PAGE_SIZE = 100

/**
 * Fetches the first page of sprints when the timeline tab is open.
 */
export function useSprintTimeline(enabled: boolean, revision: number) {
  const [rows, setRows] = useState<readonly ResponseGetSprintRowType[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!enabled) {
      return
    }

    const abortController = new AbortController()
    let isActive = true
    setLoading(true)

    void tskDispatcher
      .getSprints(
        { currentPage: 1, recordsPerPage: TIMELINE_PAGE_SIZE },
        { signal: abortController.signal },
      )
      .then((result) => {
        if (!isActive) {
          return
        }

        setRows(result.data)
      })
      .catch(() => {
        if (isActive) {
          setRows([])
        }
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
  }, [enabled, revision])

  return { rows, loading }
}
