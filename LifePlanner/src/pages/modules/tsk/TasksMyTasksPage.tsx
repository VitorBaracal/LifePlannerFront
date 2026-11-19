import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SprintPriorityBadge } from '@/features/tsk/sprint/SprintFieldBadge'
import { TaskStatusBadge } from '@/features/tsk/task/TaskStatusBadge'
import { tskDispatcher } from '@/shared/api/modules/tsk/dispatcher/TskDispatcher'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { useAppLanguage } from '@/shared/hooks/app/useAppLanguage'
import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'
import { formatSprintDate } from '@/shared/utils/modules/tsk/sprint/formatSprintDate'
import { TASK_SCREEN_QUERY } from '@/shared/utils/modules/tsk/task/taskScreenPath'

/**
 * Created at: 16/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Tasks page. The `task` query loads that task from GET getTask.
 */
export function TasksMyTasksPage() {
  const dictionary = useAppDictionary()
  const language = useAppLanguage()
  const [params] = useSearchParams()
  const rawId = params.get(TASK_SCREEN_QUERY)
  const taskId = rawId == null ? null : Number(rawId)
  const hasTask = taskId != null && Number.isInteger(taskId) && taskId > 0
  const [task, setTask] = useState<ResponseGetTaskRowType | null>(null)
  const [phase, setPhase] = useState<'empty' | 'loading' | 'ready' | 'missing'>('empty')

  useEffect(() => {
    if (!hasTask || taskId == null) {
      setTask(null)
      setPhase('empty')
      return
    }

    const abortController = new AbortController()
    let isActive = true
    setPhase('loading')

    void tskDispatcher
      .getTasks(
        {
          currentPage: 1,
          recordsPerPage: 1,
          filters: { id: [String(taskId)] },
        },
        { signal: abortController.signal },
      )
      .then((result) => {
        if (!isActive) {
          return
        }

        const row = result.data[0] ?? null
        setTask(row)
        setPhase(row == null ? 'missing' : 'ready')
      })
      .catch(() => {
        if (!isActive) {
          return
        }

        setTask(null)
        setPhase('missing')
      })

    return () => {
      isActive = false
      abortController.abort()
    }
  }, [hasTask, taskId])

  return (
    <main className="module-page">
      <h1 className="module-page__title">{dictionary(EnumAppDictionary.tsk.PAGE_MY_TASKS)}</h1>
      {phase === 'empty' ? (
        <p className="module-page__subtitle">{dictionary(EnumAppDictionary.tsk.TASK_EMPTY)}</p>
      ) : null}
      {phase === 'loading' ? (
        <p className="module-page__subtitle">{dictionary(EnumAppDictionary.tsk.SPRINT_TASKS_LOADING)}</p>
      ) : null}
      {phase === 'missing' ? (
        <p className="module-page__subtitle">{dictionary(EnumAppDictionary.tsk.TASK_NOT_FOUND)}</p>
      ) : null}
      {phase === 'ready' && task != null ? (
        <article className="task-screen">
          <h2 className="task-screen__title">{task.title}</h2>
          <div className="task-screen__meta">
            <TaskStatusBadge status={task.status} />
            <SprintPriorityBadge priority={task.priority} />
          </div>
          {task.description ? <p className="task-screen__description">{task.description}</p> : null}
          <p className="task-screen__dates">
            {formatSprintDate(task.startDate, language)}
            {' · '}
            {formatSprintDate(task.dueDate, language)}
          </p>
        </article>
      ) : null}
    </main>
  )
}
