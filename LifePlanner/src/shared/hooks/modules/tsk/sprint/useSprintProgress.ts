import { useEffect, useState } from 'react'
import { tskDispatcher } from '@/shared/api/modules/tsk/dispatcher/TskDispatcher'
import { countOverdueTasks } from '@/shared/utils/modules/tsk/sprint/countOverdueTasks'
import {
  resolveSprintProgress,
  SPRINT_PROGRESS_COMPLETED_STATUS,
  type SprintProgress,
} from '@/shared/utils/modules/tsk/sprint/resolveSprintProgress'

/**
 * Created at: 16/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Loads finished and total task counts for the sprints on screen.
 */

/**
 * One pair of count calls per sprint id. Finished means status FINISHED.
 */
export function useSprintProgress(sprintIds: readonly number[]) {
  const [progressById, setProgressById] = useState<ReadonlyMap<number, SprintProgress>>(
    () => new Map(),
  )

  const idKey = sprintIds.join(',')

  useEffect(() => {
    const ids = idKey === '' ? [] : idKey.split(',').map((value) => Number(value))

    if (ids.length === 0) {
      setProgressById(new Map())
      return
    }

    const abortController = new AbortController()
    let isActive = true

    void Promise.all([
      Promise.all(
        ids.map(async (sprintId) => {
          const sprintFilter = { sprint: [String(sprintId)] }
          const [total, completed] = await Promise.all([
            tskDispatcher.countTasks(sprintFilter, { signal: abortController.signal }),
            tskDispatcher.countTasks(
              { ...sprintFilter, status: [SPRINT_PROGRESS_COMPLETED_STATUS] },
              { signal: abortController.signal },
            ),
          ])

          return [sprintId, completed, total] as const
        }),
      ),
      tskDispatcher
        .getTasks(
          {
            currentPage: 1,
            recordsPerPage: 100,
            filters: { sprint: ids.map((sprintId) => String(sprintId)) },
          },
          { signal: abortController.signal },
        )
        .then((result) => countOverdueTasks(result.data))
        .catch(() => new Map<number, number>()),
    ])
      .then(([entries, overdueBySprint]) =>
        entries.map(
          ([sprintId, completed, total]) =>
            [
              sprintId,
              resolveSprintProgress(completed, total, overdueBySprint.get(sprintId) ?? 0),
            ] as const,
        ),
      )
      .then((entries) => {
        if (!isActive) {
          return
        }

        setProgressById(new Map(entries))
      })
      .catch(() => {
        if (!isActive) {
          return
        }

        setProgressById(new Map())
      })

    return () => {
      isActive = false
      abortController.abort()
    }
  }, [idKey])

  return progressById
}
