import { Check, RotateCcw, Trash2 } from 'lucide-react'
import { BaseButton } from '@/components/core/buttons/BaseButton'
import { BaseIconButton } from '@/components/core/buttons/BaseIconButton'
import { RecordBreadcrumbs } from '@/components/shared/navigation/RecordBreadcrumbs'
import { RecordDetailHeader } from '@/components/shared/panel/RecordDetailHeader'
import { AppRoutes } from '@/app/router/routes/AppRoutes'
import { TaskDetailOutlook } from '@/features/tsk/task/detail/TaskDetailOutlook'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { EnumTaskStatus, isTaskClosed } from '@/shared/enums/app/modules/tsk/EnumTaskStatus'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { useLocalizedPath } from '@/shared/hooks/app/useLocalizedPath'
import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import { buildSprintScreenPath } from '@/shared/utils/modules/tsk/sprint/sprintScreenPath'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Task detail header. Breadcrumbs, the finish toggle beside the title, the outlook, and the page actions.
 */

const ICON_PROPS = { size: 16, strokeWidth: 2, 'aria-hidden': true as const }

export type TaskDetailHeaderProps = {
  readonly task: ResponseGetTaskRowType
  readonly sprintName?: string
  readonly now: Date
  readonly busy: boolean
  readonly onFinish: () => void
  readonly onReopen: () => void
  readonly onDelete: () => void
}

export function TaskDetailHeader({
  task,
  sprintName,
  now,
  busy,
  onFinish,
  onReopen,
  onDelete,
}: TaskDetailHeaderProps) {
  const dictionary = useAppDictionary()
  const localize = useLocalizedPath()
  const done = task.status === EnumTaskStatus.FINISHED
  const crumbs = [
    {
      id: 'tasks',
      label: dictionary(EnumAppDictionary.tsk.PAGE_TASKS),
      to: localize(AppRoutes.TASKS_TASKS),
    },
    ...(sprintName
      ? [
          {
            id: 'sprint',
            label: sprintName,
            to: localize(buildSprintScreenPath(task.sprint)),
          },
        ]
      : []),
    { id: 'task', label: task.title },
  ]

  return (
    <RecordDetailHeader
      title={task.title}
      titleClassName={joinClassNames(isTaskClosed(task.status) && 'is-closed')}
      breadcrumbs={
        <RecordBreadcrumbs aria-label={dictionary(EnumAppDictionary.tsk.TASK_BREADCRUMBS)} items={crumbs} />
      }
      leading={
        <button
          type="button"
          className={joinClassNames('task-detail-header__toggle', done && 'is-done')}
          aria-pressed={done}
          aria-label={dictionary(
            done ? EnumAppDictionary.tsk.TASK_REOPEN_NAMED : EnumAppDictionary.tsk.TASK_FINISH_NAMED,
            { name: task.title },
          )}
          disabled={busy || task.status === EnumTaskStatus.CANCELLED}
          onClick={done ? onReopen : onFinish}
        >
          <Check size={14} strokeWidth={3} aria-hidden="true" />
        </button>
      }
      meta={
        <TaskDetailOutlook
          status={task.status}
          priority={task.priority}
          startDate={task.startDate}
          dueDate={task.dueDate}
          completedAt={task.completedAt}
          now={now}
        />
      }
      actions={
        <>
          {done ? (
            <BaseButton variant="primary" isLoading={busy} onClick={onReopen}>
              <RotateCcw {...ICON_PROPS} />
              {dictionary(EnumAppDictionary.tsk.TASK_REOPEN)}
            </BaseButton>
          ) : (
            <BaseButton
              variant="primary"
              isLoading={busy}
              disabled={task.status === EnumTaskStatus.CANCELLED}
              onClick={onFinish}
            >
              <Check {...ICON_PROPS} />
              {dictionary(EnumAppDictionary.tsk.TASK_FINISH)}
            </BaseButton>
          )}
          <BaseIconButton
            variant="secondary"
            className="task-detail-header__delete"
            ariaLabel={dictionary(EnumAppDictionary.tsk.SPRINT_DELETE)}
            onClick={onDelete}
          >
            <Trash2 {...ICON_PROPS} />
          </BaseIconButton>
        </>
      }
    />
  )
}
