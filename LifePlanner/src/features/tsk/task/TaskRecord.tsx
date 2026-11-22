import { Zap } from 'lucide-react'
import { BaseCheckbox } from '@/components/core/checkbox/BaseCheckbox'
import { SprintPriorityBadge } from '@/features/tsk/sprint/SprintFieldBadge'
import { TaskDueLabel } from '@/features/tsk/task/TaskDueLabel'
import { TaskStatusBadge } from '@/features/tsk/task/TaskStatusBadge'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { isTaskClosed } from '@/shared/enums/app/modules/tsk/EnumTaskStatus'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Task card. The card opens the detail drawer. The grid menu owns the actions.
 */

const VISIBLE_TAGS = 3

export type TaskRecordProps = {
  readonly task: ResponseGetTaskRowType
  readonly sprintName?: string
  readonly now: Date
  readonly selected?: boolean
  readonly onSelectedChange: (selected: boolean) => void
  readonly onOpen: () => void
}

export function TaskRecord({
  task,
  sprintName,
  now,
  selected = false,
  onSelectedChange,
  onOpen,
}: TaskRecordProps) {
  const dictionary = useAppDictionary()
  const visibleTags = task.tags.slice(0, VISIBLE_TAGS)
  const hiddenTags = task.tags.length - visibleTags.length

  return (
    <article
      className={joinClassNames(
        'sprint-record',
        'task-record',
        selected && 'sprint-record--selected',
        isTaskClosed(task.status) && 'task-record--closed',
      )}
      aria-selected={selected}
      onClick={onOpen}
    >
      <div className="sprint-record__top">
        <span
          className="sprint-record__check"
          onClick={(event) => event.stopPropagation()}
          onKeyDown={(event) => event.stopPropagation()}
        >
          <BaseCheckbox
            bare
            checked={selected}
            aria-label={dictionary(EnumAppDictionary.tsk.SPRINT_SELECT, { name: task.title })}
            onCheckedChange={onSelectedChange}
          />
        </span>
        <TaskStatusBadge status={task.status} />
      </div>
      <h3 className="sprint-record__title task-record__title">{task.title}</h3>
      <p
        className={joinClassNames(
          'sprint-record__description',
          'task-record__description',
          !task.description && 'task-record__description--empty',
        )}
      >
        {task.description || '—'}
      </p>
      {visibleTags.length > 0 ? (
        <ul className="task-record__tags">
          {visibleTags.map((tag) => (
            <li
              key={tag.tag}
              className="task-record__tag"
              style={{ ['--task-tag-color' as string]: tag.color }}
            >
              {tag.name}
            </li>
          ))}
          {hiddenTags > 0 ? <li className="task-record__tag task-record__tag--more">+{hiddenTags}</li> : null}
        </ul>
      ) : null}
      <div className="sprint-record__foot task-record__foot">
        <span className="task-record__sprint">
          <Zap size={13} strokeWidth={2} aria-hidden="true" />
          <span>{sprintName ?? '—'}</span>
        </span>
        <span className="task-record__meta">
          <TaskDueLabel status={task.status} dueDate={task.dueDate} now={now} hideEmpty />
          <SprintPriorityBadge priority={task.priority} />
        </span>
      </div>
    </article>
  )
}
