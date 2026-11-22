import type { ReactNode } from 'react'
import { Check, Circle } from 'lucide-react'
import { BaseEmptyState } from '@/components/core/emptystate/BaseEmptyState'
import { SprintPriorityBadge } from '@/features/tsk/sprint/SprintFieldBadge'
import { TaskDueLabel } from '@/features/tsk/task/TaskDueLabel'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { EnumTaskStatus, isTaskClosed } from '@/shared/enums/app/modules/tsk/EnumTaskStatus'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Compact task list for the dashboard. The mark finishes the task, the title opens it.
 */

export type TaskDayListProps = {
  readonly 'aria-label': string
  readonly tasks: readonly ResponseGetTaskRowType[]
  readonly now: Date
  readonly sprintNames: ReadonlyMap<number, string>
  readonly finishingIds: ReadonlySet<number>
  readonly limit?: number
  readonly empty: ReactNode
  readonly onFinish: (task: ResponseGetTaskRowType) => void
  readonly onOpen: (task: ResponseGetTaskRowType) => void
}

export function TaskDayList({
  'aria-label': ariaLabel,
  tasks,
  now,
  sprintNames,
  finishingIds,
  limit,
  empty,
  onFinish,
  onOpen,
}: TaskDayListProps) {
  const dictionary = useAppDictionary()
  const visible = limit == null ? tasks : tasks.slice(0, limit)
  const hidden = tasks.length - visible.length

  if (tasks.length === 0) {
    return <BaseEmptyState tone="success" className="task-day-list__empty" title={empty} />
  }

  return (
    <>
      <ul className="task-day-list" aria-label={ariaLabel}>
        {visible.map((task) => {
          const done = task.status === EnumTaskStatus.FINISHED
          const closed = isTaskClosed(task.status)

          return (
            <li key={task.id} className={joinClassNames('task-day-list__item', closed && 'is-closed')}>
              <button
                type="button"
                className={joinClassNames('task-day-list__mark', done && 'is-done')}
                aria-label={dictionary(EnumAppDictionary.tsk.TASK_FINISH_NAMED, { name: task.title })}
                disabled={closed || finishingIds.has(task.id)}
                onClick={() => onFinish(task)}
              >
                {done ? <Check size={12} strokeWidth={3} /> : <Circle size={16} strokeWidth={2} />}
              </button>
              <div className="task-day-list__main">
                <button type="button" className="task-day-list__title" onClick={() => onOpen(task)}>
                  {task.title}
                </button>
                <span className="task-day-list__sub">
                  <TaskDueLabel status={task.status} dueDate={task.dueDate} now={now} hideEmpty />
                  <SprintPriorityBadge priority={task.priority} />
                  <span className="task-day-list__sprint">{sprintNames.get(task.sprint) ?? ''}</span>
                </span>
              </div>
            </li>
          )
        })}
      </ul>
      {hidden > 0 ? (
        <p className="task-day-list__more">
          {dictionary(EnumAppDictionary.tsk.SPRINT_TASKS_MORE, { count: String(hidden) })}
        </p>
      ) : null}
    </>
  )
}
