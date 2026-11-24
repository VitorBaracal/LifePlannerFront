import { useEffect, useState } from 'react'
import { tskDispatcher } from '@/shared/api/modules/tsk/dispatcher/TskDispatcher'
import type { ResponseGetSprintRowType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/types/ResponseGetSprintRowType'

/**
 * Created at: 22/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Loads one sprint for its detail page from GET getSprint.
 */

export type SprintDetailPhase = 'loading' | 'ready' | 'missing'

type SprintDetailState = {
  readonly sprintId: number | null
  readonly sprint: ResponseGetSprintRowType | null
}

/**
 * Loads the sprint named by `rawId`. An id that is not a positive integer is `missing` at once.
 */
export function useSprintDetail(rawId: string | undefined) {
  const parsedId = Number(rawId)
  const sprintId = Number.isInteger(parsedId) && parsedId > 0 ? parsedId : null
  const [state, setState] = useState<SprintDetailState | null>(null)

  useEffect(() => {
    if (sprintId == null) {
      return
    }

    const abortController = new AbortController()
    let isActive = true

    void tskDispatcher
      .getSprints(
        { currentPage: 1, recordsPerPage: 1, filters: { id: [String(sprintId)] } },
        { signal: abortController.signal },
      )
      .then((result) => {
        if (isActive) {
          setState({ sprintId, sprint: result.data.find((row) => row.id === sprintId) ?? null })
        }
      })
      .catch(() => {
        if (isActive) {
          setState({ sprintId, sprint: null })
        }
      })

    return () => {
      isActive = false
      abortController.abort()
    }
  }, [sprintId])

  const current = state?.sprintId === sprintId ? state : null
  const phase: SprintDetailPhase =
    sprintId == null ? 'missing' : current == null ? 'loading' : current.sprint == null ? 'missing' : 'ready'

  function replace(next: ResponseGetSprintRowType) {
    setState((previous) =>
      previous?.sprint == null || previous.sprint.id !== next.id ? previous : { ...previous, sprint: next },
    )
  }

  return { sprint: current?.sprint ?? null, phase, replace }
}
