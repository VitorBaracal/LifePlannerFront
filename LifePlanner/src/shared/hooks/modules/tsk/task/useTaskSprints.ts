import { useEffect, useMemo, useState } from 'react'
import { tskDispatcher } from '@/shared/api/modules/tsk/dispatcher/TskDispatcher'
import type { ResponseGetSprintRowType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/types/ResponseGetSprintRowType'
import { collectWebServicePages } from '@/shared/utils/api/core/collectWebServicePages'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Loads the sprints a task can belong to. Feeds the sprint name, the sprint filter, and the form picker.
 */

const SPRINT_PAGE_SIZE = 100
const SPRINT_MAX_PAGES = 5

/**
 * Fetches up to five pages of sprints once per revision.
 */
export function useTaskSprints(revision = 0) {
  const [sprints, setSprints] = useState<readonly ResponseGetSprintRowType[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const abortController = new AbortController()
    let isActive = true
    setLoading(true)

    void collectWebServicePages(
      (currentPage) =>
        tskDispatcher.getSprints(
          { currentPage, recordsPerPage: SPRINT_PAGE_SIZE },
          { signal: abortController.signal },
        ),
      SPRINT_MAX_PAGES,
    )
      .then((result) => {
        if (isActive) {
          setSprints(result.rows)
        }
      })
      .catch(() => {
        if (isActive) {
          setSprints([])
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
  }, [revision])

  const sprintNames = useMemo(
    () => new Map(sprints.map((sprint) => [sprint.id, sprint.name])),
    [sprints],
  )

  return { sprints, sprintNames, loading }
}
