import { useEffect, useState } from 'react'
import { tskDispatcher } from '@/shared/api/modules/tsk/dispatcher/TskDispatcher'
import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Loads one task for its detail page from GET getTask.
 */

export type TaskDetailPhase = 'loading' | 'ready' | 'missing'

type TaskDetailState = {
  readonly taskId: number | null
  readonly task: ResponseGetTaskRowType | null
}

/**
 * Loads the task named by `rawId`. An id that is not a positive integer is `missing` at once.
 * `replace` keeps the page in step after a write; write payloads have no tags, so the loaded tags stay.
 */
export function useTaskDetail(rawId: string | undefined) {
  const parsedId = Number(rawId)
  const taskId = Number.isInteger(parsedId) && parsedId > 0 ? parsedId : null
  const [state, setState] = useState<TaskDetailState | null>(null)

  useEffect(() => {
    if (taskId == null) {
      return
    }

    const abortController = new AbortController()
    let isActive = true

    void tskDispatcher
      .getTasks(
        { currentPage: 1, recordsPerPage: 1, filters: { id: [String(taskId)] } },
        { signal: abortController.signal },
      )
      .then((result) => {
        if (isActive) {
          setState({ taskId, task: result.data[0] ?? null })
        }
      })
      .catch(() => {
        if (isActive) {
          setState({ taskId, task: null })
        }
      })

    return () => {
      isActive = false
      abortController.abort()
    }
  }, [taskId])

  const current = state?.taskId === taskId ? state : null
  const phase: TaskDetailPhase =
    taskId == null ? 'missing' : current == null ? 'loading' : current.task == null ? 'missing' : 'ready'

  function replace(next: Omit<ResponseGetTaskRowType, 'tags'>) {
    setState((previous) =>
      previous?.task == null || previous.task.id !== next.id
        ? previous
        : { ...previous, task: { ...next, tags: previous.task.tags } },
    )
  }

  return { task: current?.task ?? null, phase, replace }
}
