import { Check, RotateCcw, Trash2 } from 'lucide-react'
import { BaseButton } from '@/components/core/buttons/BaseButton'
import { BaseIconButton } from '@/components/core/buttons/BaseIconButton'
import { RecordBreadcrumbs } from '@/components/shared/navigation/RecordBreadcrumbs'
import { RecordDetailHeader } from '@/components/shared/panel/RecordDetailHeader'
import { AppRoutes } from '@/app/router/routes/AppRoutes'
import { SprintDetailName } from '@/features/tsk/sprint/SprintDetailName'
import { TaskDetailOutlook } from '@/features/tsk/task/TaskDetailOutlook'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { EnumSprintStatus } from '@/shared/enums/app/modules/tsk/EnumSprintStatus'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { useLocalizedPath } from '@/shared/hooks/app/useLocalizedPath'
import type { ResponseGetSprintRowType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/types/ResponseGetSprintRowType'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 22/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Sprint detail header. Breadcrumbs, the finish toggle beside the name, the outlook, and delete.
 */

const ICON_PROPS = { size: 16, strokeWidth: 2, 'aria-hidden': true as const }

export type SprintDetailHeaderProps = {
  readonly savingName?: boolean
  readonly busy?: boolean
  readonly sprint: ResponseGetSprintRowType
  readonly now: Date
  readonly onSaveName: (name: string) => Promise<boolean>
  readonly onFinish: () => void
  readonly onReopen: () => void
  readonly onDelete: () => void
}

export function SprintDetailHeader({
  savingName = false,
  busy = false,
  sprint,
  now,
  onSaveName,
  onFinish,
  onReopen,
  onDelete,
}: SprintDetailHeaderProps) {
  const dictionary = useAppDictionary()
  const localize = useLocalizedPath()
  const done = sprint.status === EnumSprintStatus.FINISHED

  return (
    <RecordDetailHeader
      title={
        <SprintDetailName isLoading={savingName} closed={done} name={sprint.name} onSave={onSaveName} />
      }
      breadcrumbs={
        <RecordBreadcrumbs
          aria-label={dictionary(EnumAppDictionary.tsk.SPRINT_BREADCRUMBS)}
          items={[
            {
              id: 'sprints',
              label: dictionary(EnumAppDictionary.tsk.PAGE_SPRINTS),
              to: localize(AppRoutes.TASKS_SPRINTS),
            },
            { id: 'sprint', label: sprint.name },
          ]}
        />
      }
      leading={
        <button
          type="button"
          className={joinClassNames('task-detail-header__toggle', done && 'is-done')}
          aria-pressed={done}
          aria-label={dictionary(
            done ? EnumAppDictionary.tsk.SPRINT_REOPEN_NAMED : EnumAppDictionary.tsk.SPRINT_FINISH_NAMED,
            { name: sprint.name },
          )}
          disabled={busy}
          onClick={done ? onReopen : onFinish}
        >
          <Check size={14} strokeWidth={3} aria-hidden="true" />
        </button>
      }
      meta={
        <TaskDetailOutlook
          status={sprint.status}
          priority={sprint.priority}
          startDate={sprint.startDate}
          dueDate={sprint.dueDate}
          completedAt={sprint.completedAt}
          now={now}
        />
      }
      actions={
        <>
          {done ? (
            <BaseButton variant="primary" isLoading={busy} onClick={onReopen}>
              <RotateCcw {...ICON_PROPS} />
              {dictionary(EnumAppDictionary.tsk.SPRINT_REOPEN)}
            </BaseButton>
          ) : (
            <BaseButton variant="primary" isLoading={busy} onClick={onFinish}>
              <Check {...ICON_PROPS} />
              {dictionary(EnumAppDictionary.tsk.SPRINT_FINISH)}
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
