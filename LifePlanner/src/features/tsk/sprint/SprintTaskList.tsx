import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, ChevronDown, ChevronRight, Circle, Pause, Play, X } from 'lucide-react'
import { BaseSelect } from '@/components/core/inputs/BaseSelect'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import {
  EnumTaskStatus,
  EnumTaskStatusRegistry,
  isTaskStatus,
} from '@/shared/enums/app/modules/tsk/EnumTaskStatus'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { useLocalizedPath } from '@/shared/hooks/app/useLocalizedPath'
import { useSprintTasks } from '@/shared/hooks/modules/tsk/sprint/useSprintTasks'
import {
  SprintTaskSort,
  groupSprintTasks,
} from '@/shared/utils/modules/tsk/task/groupSprintTasks'
import { buildTaskScreenPath } from '@/shared/utils/modules/tsk/task/taskScreenPath'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 16/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Tasks of one sprint, grouped by status. A row opens that task on the tasks screen.
 */

const VISIBLE_TASKS = 3

export type SprintTaskListProps = {
  readonly sprintId: number | null
}

function statusTone(status: string): string {
  if (status === EnumTaskStatus.LAUNCHED) {
    return 'launched'
  }

  if (status === EnumTaskStatus.IN_PROGRESS) {
    return 'in-progress'
  }

  if (status === EnumTaskStatus.SUSPENDED) {
    return 'suspended'
  }

  if (status === EnumTaskStatus.FINISHED) {
    return 'finished'
  }

  return 'default'
}

function StatusGlyph({ status }: { readonly status: string }) {
  const tone = statusTone(status)

  if (status === EnumTaskStatus.FINISHED) {
    return (
      <span className={joinClassNames('sprint-task-group__glyph', `sprint-task-group__glyph--${tone}`)}>
        <Check size={12} strokeWidth={3} />
      </span>
    )
  }

  if (status === EnumTaskStatus.IN_PROGRESS) {
    return (
      <span className={joinClassNames('sprint-task-group__glyph', `sprint-task-group__glyph--${tone}`)}>
        <Play size={9} strokeWidth={0} fill="currentColor" />
      </span>
    )
  }

  if (status === EnumTaskStatus.SUSPENDED) {
    return (
      <span className={joinClassNames('sprint-task-group__glyph', `sprint-task-group__glyph--${tone}`)}>
        <Pause size={9} strokeWidth={0} fill="currentColor" />
      </span>
    )
  }

  if (status === EnumTaskStatus.CANCELLED) {
    return (
      <span className={joinClassNames('sprint-task-group__glyph', `sprint-task-group__glyph--${tone}`)}>
        <X size={12} strokeWidth={3} />
      </span>
    )
  }

  return (
    <span className={joinClassNames('sprint-task-group__glyph', `sprint-task-group__glyph--${tone}`)} />
  )
}

function TaskMark({ status }: { readonly status: string }) {
  const className = joinClassNames('sprint-task__mark', `sprint-task__mark--${statusTone(status)}`)

  if (status === EnumTaskStatus.FINISHED) {
    return <Check className={className} size={15} strokeWidth={2.5} />
  }

  return <Circle className={className} size={15} strokeWidth={2} />
}

export function SprintTaskList({ sprintId }: SprintTaskListProps) {
  const dictionary = useAppDictionary()
  const localize = useLocalizedPath()
  const navigate = useNavigate()
  const { tasks, loading } = useSprintTasks(sprintId)
  const [sort, setSort] = useState<SprintTaskSort>(SprintTaskSort.TITLE)
  const [collapsed, setCollapsed] = useState<ReadonlySet<string>>(() => new Set())
  const [revealed, setRevealed] = useState<ReadonlySet<string>>(() => new Set())
  const groups = useMemo(() => groupSprintTasks(tasks, sort), [tasks, sort])

  useEffect(() => {
    setCollapsed(new Set())
    setRevealed(new Set())
  }, [sprintId])

  function statusLabel(status: string) {
    return isTaskStatus(status) ? dictionary(EnumTaskStatusRegistry[status].label) : status
  }

  function toggleGroup(status: string) {
    setCollapsed((current) => {
      const next = new Set(current)

      if (next.has(status)) {
        next.delete(status)
      } else {
        next.add(status)
      }

      return next
    })
  }

  function revealGroup(status: string) {
    setRevealed((current) => new Set(current).add(status))
  }

  return (
    <section className="sprint-task-list">
      <div className="sprint-task-list__toolbar">
        <h3 className="sprint-task-list__heading">{dictionary(EnumAppDictionary.tsk.SPRINT_TASKS)}</h3>
        {tasks.length > 0 ? (
          <BaseSelect
            size="sm"
            ariaLabel={dictionary(EnumAppDictionary.tsk.SPRINT_TASK_SORT)}
            value={sort}
            options={[
              {
                value: SprintTaskSort.TITLE,
                label: dictionary(EnumAppDictionary.tsk.SPRINT_TASK_SORT_TITLE),
              },
              {
                value: SprintTaskSort.DUE_DATE,
                label: dictionary(EnumAppDictionary.tsk.SPRINT_TASK_SORT_DUE),
              },
              {
                value: SprintTaskSort.PRIORITY,
                label: dictionary(EnumAppDictionary.tsk.SPRINT_TASK_SORT_PRIORITY),
              },
            ]}
            onChange={(value) => {
              if (
                value === SprintTaskSort.TITLE ||
                value === SprintTaskSort.DUE_DATE ||
                value === SprintTaskSort.PRIORITY
              ) {
                setSort(value)
              }
            }}
          />
        ) : null}
      </div>
      {loading ? (
        <p className="sprint-task-list__empty">{dictionary(EnumAppDictionary.tsk.SPRINT_TASKS_LOADING)}</p>
      ) : null}
      {!loading && tasks.length === 0 ? (
        <p className="sprint-task-list__empty">{dictionary(EnumAppDictionary.tsk.SPRINT_TASKS_EMPTY)}</p>
      ) : null}
      {!loading && groups.length > 0 ? (
        <div className="sprint-task-groups">
          {groups.map((group) => {
            const open = !collapsed.has(group.status)
            const visibleTasks = revealed.has(group.status)
              ? group.tasks
              : group.tasks.slice(0, VISIBLE_TASKS)
            const hiddenCount = group.tasks.length - visibleTasks.length

            return (
              <section
                key={group.status}
                className={joinClassNames(
                  'sprint-task-group',
                  `sprint-task-group--${statusTone(group.status)}`,
                )}
              >
                <button
                  type="button"
                  className="sprint-task-group__toggle"
                  aria-expanded={open}
                  onClick={() => toggleGroup(group.status)}
                >
                  {open ? (
                    <ChevronDown className="sprint-task-group__chevron" size={16} strokeWidth={2} />
                  ) : (
                    <ChevronRight className="sprint-task-group__chevron" size={16} strokeWidth={2} />
                  )}
                  <StatusGlyph status={group.status} />
                  <span className="sprint-task-group__label">
                    {statusLabel(group.status)} ({group.tasks.length})
                  </span>
                </button>
                {open ? (
                  <div className="sprint-task-group__body">
                    <ul className="sprint-task-list__items">
                      {visibleTasks.map((task) => (
                        <li key={task.id} className="sprint-task">
                          <button
                            type="button"
                            className="sprint-task__toggle"
                            onClick={() => navigate(localize(buildTaskScreenPath(task.id)))}
                          >
                            <TaskMark status={task.status} />
                            <span className="sprint-task__title">{task.title}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                    {hiddenCount > 0 ? (
                      <button
                        type="button"
                        className="sprint-task-group__more"
                        onClick={() => revealGroup(group.status)}
                      >
                        {dictionary(EnumAppDictionary.tsk.SPRINT_TASKS_MORE, {
                          count: String(hiddenCount),
                        })}
                      </button>
                    ) : null}
                  </div>
                ) : null}
              </section>
            )
          })}
        </div>
      ) : null}
    </section>
  )
}
