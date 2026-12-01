import { useState } from 'react'
import { FileQuestion } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { BaseButton } from '@/components/core/buttons/BaseButton'
import { BaseEmptyState } from '@/components/core/emptystate/BaseEmptyState'
import { BaseSkeleton } from '@/components/core/skeleton/BaseSkeleton'
import { AppRoutes } from '@/app/router/routes/AppRoutes'
import { DeleteTaskDialog } from '@/features/tsk/task/DeleteTaskDialog'
import { RecordDetailLayout } from '@/components/shared/panel/RecordDetailLayout'
import { TaskDetailDescription } from '@/features/tsk/task/TaskDetailDescription'
import { TaskDetailHeader } from '@/features/tsk/task/TaskDetailHeader'
import { TaskDetailProperties } from '@/features/tsk/task/TaskDetailProperties'
import { TaskDetailSections } from '@/features/tsk/task/TaskDetailSections'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { useLocalizedPath } from '@/shared/hooks/app/useLocalizedPath'
import { useTaskDetail } from '@/shared/hooks/modules/tsk/task/useTaskDetail'
import { useTaskFinish } from '@/shared/hooks/modules/tsk/task/useTaskFinish'
import { useTaskInlineSave } from '@/shared/hooks/modules/tsk/task/useTaskInlineSave'
import { useTaskReopen } from '@/shared/hooks/modules/tsk/task/useTaskReopen'
import { useTaskSprints } from '@/shared/hooks/modules/tsk/task/useTaskSprints'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Tasks task detail page. Header actions, description, sections, and the inline properties column.
 */
export function TasksTaskDetailPage() {
  const dictionary = useAppDictionary()
  const localize = useLocalizedPath()
  const navigate = useNavigate()
  const { taskId } = useParams()
  const [now] = useState(() => new Date())
  const [activityRevision, setActivityRevision] = useState(0)
  const detail = useTaskDetail(taskId)

  function replaceTask(next: Parameters<typeof detail.replace>[0]) {
    detail.replace(next)
    setActivityRevision((current) => current + 1)
  }

  const { sprintNames } = useTaskSprints()
  const { finish, finishing } = useTaskFinish(replaceTask)
  const { reopen, reopening } = useTaskReopen(replaceTask)
  const { save, state: saveState, savingField } = useTaskInlineSave(replaceTask)
  const [deleting, setDeleting] = useState(false)
  const task = detail.task
  const listPath = localize(AppRoutes.TASKS_TASKS)

  if (detail.phase === 'loading') {
    return (
      <main className="module-page tasks-task-detail-page" aria-busy="true">
        <BaseSkeleton height={28} width="40%" ariaLabel={dictionary(EnumAppDictionary.core.LOADING)} />
        <RecordDetailLayout aside={<BaseSkeleton height={320} />}>
          <BaseSkeleton height={220} />
        </RecordDetailLayout>
      </main>
    )
  }

  if (task == null) {
    return (
      <main className="module-page tasks-task-detail-page">
        <BaseEmptyState
          tone="neutral"
          icon={<FileQuestion size={28} strokeWidth={1.75} aria-hidden="true" />}
          title={dictionary(EnumAppDictionary.tsk.TASK_NOT_FOUND)}
          description={dictionary(EnumAppDictionary.tsk.TASK_NOT_FOUND_DESCRIPTION)}
          action={
            <BaseButton variant="primary" onClick={() => navigate(listPath)}>
              {dictionary(EnumAppDictionary.tsk.TASK_BACK_TO_LIST)}
            </BaseButton>
          }
        />
      </main>
    )
  }

  const sprintName = sprintNames.get(task.sprint)

  return (
    <main className="module-page tasks-task-detail-page">
      <TaskDetailHeader
        task={task}
        sprintName={sprintName}
        now={now}
        busy={finishing || reopening}
        onFinish={() => {
          void finish([task])
        }}
        onReopen={() => {
          void reopen(task)
        }}
        onDelete={() => setDeleting(true)}
      />
      <RecordDetailLayout
        aside={
          <TaskDetailProperties
            task={task}
            sprintName={sprintName}
            saveState={saveState}
            savingField={savingField}
            onSave={save}
            onFinish={() => {
              void finish([task])
            }}
          />
        }
      >
        <TaskDetailDescription
          description={task.description}
          isLoading={savingField === 'description'}
          onSave={(description) => save('description', { id: task.id, description })}
        />
        <TaskDetailSections task={task} activityRevision={activityRevision} />
      </RecordDetailLayout>
      <DeleteTaskDialog
        task={deleting ? task : null}
        onClose={() => setDeleting(false)}
        onDeleted={() => navigate(listPath, { replace: true })}
      />
    </main>
  )
}
