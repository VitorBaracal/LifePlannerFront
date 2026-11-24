import { useState } from 'react'
import { FileQuestion } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { BaseButton } from '@/components/core/buttons/BaseButton'
import { BaseEmptyState } from '@/components/core/emptystate/BaseEmptyState'
import { BaseSkeleton } from '@/components/core/skeleton/BaseSkeleton'
import { RecordDetailLayout } from '@/components/shared/panel/RecordDetailLayout'
import { AppRoutes } from '@/app/router/routes/AppRoutes'
import { DeleteSprintDialog } from '@/features/tsk/sprint/DeleteSprintDialog'
import { SprintDetailDescription } from '@/features/tsk/sprint/SprintDetailDescription'
import { SprintDetailHeader } from '@/features/tsk/sprint/SprintDetailHeader'
import { SprintDetailProperties } from '@/features/tsk/sprint/SprintDetailProperties'
import { SprintDetailSections } from '@/features/tsk/sprint/SprintDetailSections'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { useLocalizedPath } from '@/shared/hooks/app/useLocalizedPath'
import { useSprintDetail } from '@/shared/hooks/modules/tsk/sprint/useSprintDetail'
import { useSprintFinish } from '@/shared/hooks/modules/tsk/sprint/useSprintFinish'
import { useSprintInlineSave } from '@/shared/hooks/modules/tsk/sprint/useSprintInlineSave'
import { useSprintProgress } from '@/shared/hooks/modules/tsk/sprint/useSprintProgress'
import { useSprintReopen } from '@/shared/hooks/modules/tsk/sprint/useSprintReopen'

/**
 * Created at: 22/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Tasks sprint detail page. Header, description, task and activity tabs, and the inline properties column.
 */
export function TasksSprintDetailPage() {
  const dictionary = useAppDictionary()
  const localize = useLocalizedPath()
  const navigate = useNavigate()
  const { sprintId } = useParams()
  const [now] = useState(() => new Date())
  const detail = useSprintDetail(sprintId)
  const sprint = detail.sprint
  const progressById = useSprintProgress(sprint == null ? [] : [sprint.id])
  const { save, state: saveState, savingField } = useSprintInlineSave(detail.replace)
  const { finish, finishing } = useSprintFinish(detail.replace)
  const { reopen, reopening } = useSprintReopen(detail.replace)
  const [deleting, setDeleting] = useState(false)
  const listPath = localize(AppRoutes.TASKS_SPRINTS)

  if (detail.phase === 'loading') {
    return (
      <main className="module-page tasks-sprint-detail-page" aria-busy="true">
        <BaseSkeleton height={28} width="40%" ariaLabel={dictionary(EnumAppDictionary.core.LOADING)} />
        <RecordDetailLayout aside={<BaseSkeleton height={320} />}>
          <BaseSkeleton height={220} />
        </RecordDetailLayout>
      </main>
    )
  }

  if (sprint == null) {
    return (
      <main className="module-page tasks-sprint-detail-page">
        <BaseEmptyState
          tone="neutral"
          icon={<FileQuestion size={28} strokeWidth={1.75} aria-hidden="true" />}
          title={dictionary(EnumAppDictionary.tsk.SPRINT_NOT_FOUND)}
          description={dictionary(EnumAppDictionary.tsk.SPRINT_NOT_FOUND_DESCRIPTION)}
          action={
            <BaseButton variant="primary" onClick={() => navigate(listPath)}>
              {dictionary(EnumAppDictionary.tsk.SPRINT_BACK_TO_LIST)}
            </BaseButton>
          }
        />
      </main>
    )
  }

  const progress = progressById.get(sprint.id) ?? null

  return (
    <main className="module-page tasks-sprint-detail-page">
      <SprintDetailHeader
        savingName={savingField === 'name'}
        busy={finishing || reopening}
        sprint={sprint}
        now={now}
        onSaveName={(name) => save('name', { id: sprint.id, name })}
        onFinish={() => {
          void finish(sprint)
        }}
        onReopen={() => {
          void reopen(sprint)
        }}
        onDelete={() => setDeleting(true)}
      />
      <RecordDetailLayout
        aside={
          <SprintDetailProperties
            saveState={saveState}
            savingField={savingField}
            sprint={sprint}
            progress={progress}
            onSave={save}
            onFinish={() => {
              void finish(sprint)
            }}
          />
        }
      >
        <SprintDetailDescription
          description={sprint.description}
          isLoading={savingField === 'description'}
          onSave={(description) => save('description', { id: sprint.id, description })}
        />
        <SprintDetailSections sprint={sprint} />
      </RecordDetailLayout>
      <DeleteSprintDialog
        sprint={deleting ? sprint : null}
        onClose={() => setDeleting(false)}
        onDeleted={() => navigate(listPath, { replace: true })}
      />
    </main>
  )
}
