import { useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { tskDispatcher } from '@/shared/api/modules/tsk/dispatcher/TskDispatcher'
import type { ResponseGetSprintRowType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/types/ResponseGetSprintRowType'
import { SPRINT_SCREEN_QUERY } from '@/shared/utils/modules/tsk/sprint/sprintScreenPath'

/**
 * Created at: 22/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Opens the sprint named by the `sprint` query once, then drops the query so closing the sheet stays closed.
 */

/**
 * Loads the sprint in the `sprint` query and hands it to `onOpen`. An unknown id only clears the query.
 */
export function useSprintDeepLink(onOpen: (sprint: ResponseGetSprintRowType) => void) {
  const [params, setParams] = useSearchParams()
  const onOpenRef = useRef(onOpen)
  const rawId = params.get(SPRINT_SCREEN_QUERY)

  useEffect(() => {
    onOpenRef.current = onOpen
  })

  useEffect(() => {
    if (rawId == null) {
      return
    }

    const sprintId = Number(rawId)
    const abortController = new AbortController()
    let isActive = true

    function clearQuery() {
      setParams(
        (current) => {
          const next = new URLSearchParams(current)
          next.delete(SPRINT_SCREEN_QUERY)
          return next
        },
        { replace: true },
      )
    }

    if (!Number.isInteger(sprintId) || sprintId <= 0) {
      clearQuery()
      return
    }

    void tskDispatcher
      .getSprints(
        { currentPage: 1, recordsPerPage: 1, filters: { id: [String(sprintId)] } },
        { signal: abortController.signal },
      )
      .then((result) => {
        const sprint = result.data.find((row) => row.id === sprintId)
        if (isActive && sprint != null) {
          onOpenRef.current(sprint)
        }
      })
      .catch(() => undefined)
      .finally(() => {
        if (isActive) {
          clearQuery()
        }
      })

    return () => {
      isActive = false
      abortController.abort()
    }
  }, [rawId, setParams])
}
