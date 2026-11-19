import { useEffect, useState } from 'react'
import { tskDispatcher } from '@/shared/api/modules/tsk/dispatcher/TskDispatcher'
import { EnumSprintStatus } from '@/shared/enums/app/modules/tsk/EnumSprintStatus'

/**
 * Created at: 18/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Server totals for every sprint and for each sprint status.
 */

export type SprintStatusCounts = {
  readonly total: number
  readonly launched: number
  readonly inProgress: number
  readonly suspended: number
  readonly finished: number
}

/**
 * Loads the five counts when the timeline is visible. `revision` refreshes them.
 */
export function useSprintStatusCounts(enabled: boolean, revision: number): SprintStatusCounts | null {
  const [counts, setCounts] = useState<SprintStatusCounts | null>(null)

  useEffect(() => {
    if (!enabled) {
      return
    }

    const abortController = new AbortController()
    let isActive = true

    void Promise.all([
      tskDispatcher.countSprints(undefined, { signal: abortController.signal }),
      tskDispatcher.countSprints(
        { status: [EnumSprintStatus.LAUNCHED] },
        { signal: abortController.signal },
      ),
      tskDispatcher.countSprints(
        { status: [EnumSprintStatus.IN_PROGRESS] },
        { signal: abortController.signal },
      ),
      tskDispatcher.countSprints(
        { status: [EnumSprintStatus.SUSPENDED] },
        { signal: abortController.signal },
      ),
      tskDispatcher.countSprints(
        { status: [EnumSprintStatus.FINISHED] },
        { signal: abortController.signal },
      ),
    ])
      .then(([total, launched, inProgress, suspended, finished]) => {
        if (!isActive) {
          return
        }

        setCounts({ total, launched, inProgress, suspended, finished })
      })
      .catch(() => {
        if (isActive) {
          setCounts(null)
        }
      })

    return () => {
      isActive = false
      abortController.abort()
    }
  }, [enabled, revision])

  return counts
}
