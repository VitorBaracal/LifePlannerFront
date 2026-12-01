import { useEffect, useState } from 'react'
import { isCancel } from 'axios'
import { tskDispatcher } from '@/shared/api/modules/tsk/dispatcher/TskDispatcher'
import type { ResponseGetTaskActivityLogRowType } from '@/shared/types/api/modules/tsk/taskActivityLog/webServiceGetTaskActivityLog/types/ResponseGetTaskActivityLogRowType'
import { compareTaskActivityRows } from '@/shared/utils/modules/tsk/task/mapTaskActivityLog'

/**
 * Created at: 30/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Loads the activity timeline of one task from GET getTaskActivityLog.
 */

const PAGE_SIZE = 100

export type TaskActivityLogPhase = 'loading' | 'ready' | 'error'

type TaskActivityLogState = {
  readonly taskId: number
  readonly revision: number
  readonly rows: readonly ResponseGetTaskActivityLogRowType[]
  readonly failed: boolean
}

/**
 * Loads every page of the timeline for `taskId`. A later `revision` loads it again after a write.
 * While that reload runs, the previous rows stay on screen.
 */
export function useTaskActivityLog(taskId: number, revision: number) {
  const [state, setState] = useState<TaskActivityLogState | null>(null)

  useEffect(() => {
    const abortController = new AbortController()
    let isActive = true

    void loadTaskActivityLog(taskId, abortController.signal)
      .then((rows) => {
        if (isActive) {
          setState({ taskId, revision, rows, failed: false })
        }
      })
      .catch((error: unknown) => {
        if (!isActive || isCancel(error)) {
          return
        }

        setState((previous) => {
          if (previous?.taskId === taskId && previous.rows.length > 0) {
            return { ...previous, revision, failed: false }
          }

          return { taskId, revision, rows: [], failed: true }
        })
      })

    return () => {
      isActive = false
      abortController.abort()
    }
  }, [taskId, revision])

  if (state?.taskId !== taskId) {
    return { phase: 'loading' as const, rows: [] as const }
  }

  if (state.failed && state.rows.length === 0) {
    return { phase: 'error' as const, rows: state.rows }
  }

  return { phase: 'ready' as const, rows: state.rows }
}

async function loadTaskActivityLog(
  taskId: number,
  signal: AbortSignal,
): Promise<readonly ResponseGetTaskActivityLogRowType[]> {
  const filters = { task: [String(taskId)] }
  const first = await tskDispatcher.getTaskActivityLog(
    { currentPage: 1, recordsPerPage: PAGE_SIZE, filters },
    { signal },
  )
  const rows = [...first.data]

  for (let page = 2; page <= first.pagination.totalPages; page += 1) {
    const next = await tskDispatcher.getTaskActivityLog(
      { currentPage: page, recordsPerPage: PAGE_SIZE, filters },
      { signal },
    )
    rows.push(...next.data)
  }

  return rows.sort(compareTaskActivityRows)
}
