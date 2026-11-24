import { Calendar, CalendarClock, CircleDot, Flag, History } from 'lucide-react'
import { TskValueSelect } from '@/components/modules/tsk/dropdown/TskValueSelect'
import { RecordPropertiesPanel } from '@/components/shared/panel/RecordPropertiesPanel'
import { SprintPriorityBadge, SprintStatusBadge } from '@/features/tsk/sprint/SprintFieldBadge'
import { SprintPriorityIcon } from '@/features/tsk/sprint/SprintPriorityIcon'
import { SprintStatusIcon } from '@/features/tsk/sprint/SprintStatusIcon'
import { SprintProgressBar } from '@/features/tsk/sprint/SprintProgressBar'
import { TaskDetailDateField } from '@/features/tsk/task/TaskDetailDateField'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { getSprintPriorityList, isSprintPriority } from '@/shared/enums/app/modules/tsk/EnumSprintPriority'
import { EnumSprintStatus, getSprintStatusList, isSprintStatus } from '@/shared/enums/app/modules/tsk/EnumSprintStatus'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { useAppLanguage } from '@/shared/hooks/app/useAppLanguage'
import type { SprintInlineSaveState } from '@/shared/hooks/modules/tsk/sprint/useSprintInlineSave'
import type { RequestPutSprintType } from '@/shared/types/api/modules/tsk/sprint/webServicePutSprint/structures/RequestPutSprintType'
import type { ResponseGetSprintRowType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/types/ResponseGetSprintRowType'
import { formatSprintDate } from '@/shared/utils/modules/tsk/sprint/formatSprintDate'
import type { SprintProgress } from '@/shared/utils/modules/tsk/sprint/resolveSprintProgress'

/**
 * Created at: 22/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Sprint properties column. Progress stays on top. Status, priority, and dates edit in place.
 */

const ICON_PROPS = { size: 16, strokeWidth: 2 }

const SAVE_NOTE = {
  idle: EnumAppDictionary.tsk.TASK_AUTOSAVE_IDLE,
  saving: EnumAppDictionary.tsk.TASK_AUTOSAVE_SAVING,
  saved: EnumAppDictionary.tsk.TASK_AUTOSAVE_SAVED,
  error: EnumAppDictionary.tsk.TASK_AUTOSAVE_ERROR,
}

export type SprintDetailPropertiesProps = {
  readonly saveState: SprintInlineSaveState
  readonly savingField: string | null
  readonly sprint: ResponseGetSprintRowType
  readonly progress: SprintProgress | null
  readonly onSave: (field: string, request: RequestPutSprintType) => Promise<boolean>
  readonly onFinish: () => void
}

export function SprintDetailProperties({
  saveState,
  savingField,
  sprint,
  progress,
  onSave,
  onFinish,
}: SprintDetailPropertiesProps) {
  const dictionary = useAppDictionary()
  const language = useAppLanguage()

  function editLabel(field: string) {
    return dictionary(EnumAppDictionary.tsk.TASK_EDIT_FIELD, { field: field.toLowerCase() })
  }

  function saveDate(field: 'startDate' | 'dueDate', value: string) {
    if (value !== '' && value !== sprint[field]) {
      void onSave(field, { id: sprint.id, [field]: value })
    }
  }

  const statusLabel = dictionary(EnumAppDictionary.tsk.SPRINT_STATUS)
  const priorityLabel = dictionary(EnumAppDictionary.tsk.SPRINT_PRIORITY)
  const startLabel = dictionary(EnumAppDictionary.tsk.SPRINT_START_DATE)
  const dueLabel = dictionary(EnumAppDictionary.tsk.SPRINT_DUE_DATE)

  return (
    <RecordPropertiesPanel
      className="sprint-detail-properties"
      title={dictionary(EnumAppDictionary.tsk.SPRINT_DETAILS)}
      intro={progress == null ? null : <SprintProgressBar progress={progress} />}
      footer={
        <p className={`sprint-detail-properties__note sprint-detail-properties__note--${saveState}`} role="status">
          {dictionary(SAVE_NOTE[saveState])}
        </p>
      }
      rows={[
        {
          id: 'status',
          icon: <CircleDot {...ICON_PROPS} />,
          label: statusLabel,
          value: (
            <TskValueSelect
              aria-label={editLabel(statusLabel)}
              isLoading={savingField === 'status'}
              value={sprint.status}
              display={<SprintStatusBadge status={sprint.status} />}
              label={statusLabel}
              options={getSprintStatusList().map((status) => ({
                id: status.id,
                label: dictionary(status.label),
                tone: status.id.toLowerCase().replace(/_/g, '-'),
                icon: <SprintStatusIcon status={status.id} />,
              }))}
              onChange={(next) => {
                if (next === sprint.status || !isSprintStatus(next)) {
                  return
                }

                if (next === EnumSprintStatus.FINISHED) {
                  onFinish()
                  return
                }

                void onSave('status', { id: sprint.id, status: next })
              }}
            />
          ),
        },
        {
          id: 'priority',
          icon: <Flag {...ICON_PROPS} />,
          label: priorityLabel,
          value: (
            <TskValueSelect
              aria-label={editLabel(priorityLabel)}
              isLoading={savingField === 'priority'}
              value={sprint.priority}
              display={<SprintPriorityBadge priority={sprint.priority} />}
              label={priorityLabel}
              options={getSprintPriorityList().map((priority) => ({
                id: priority.id,
                label: dictionary(priority.label),
                tone: priority.id.toLowerCase(),
                icon: <SprintPriorityIcon priority={priority.id} />,
              }))}
              onChange={(next) => {
                if (next !== sprint.priority && isSprintPriority(next)) {
                  void onSave('priority', { id: sprint.id, priority: next })
                }
              }}
            />
          ),
        },
        {
          id: 'start',
          icon: <Calendar {...ICON_PROPS} />,
          label: startLabel,
          value: (
            <TaskDetailDateField
              aria-label={editLabel(startLabel)}
              isLoading={savingField === 'startDate'}
              value={sprint.startDate}
              emptyLabel={dictionary(EnumAppDictionary.tsk.TASK_START_NONE)}
              onChange={(value) => saveDate('startDate', value)}
            />
          ),
        },
        {
          id: 'due',
          icon: <CalendarClock {...ICON_PROPS} />,
          label: dueLabel,
          value: (
            <TaskDetailDateField
              aria-label={editLabel(dueLabel)}
              isLoading={savingField === 'dueDate'}
              value={sprint.dueDate}
              emptyLabel={dictionary(EnumAppDictionary.tsk.TASK_DUE_NONE)}
              onChange={(value) => saveDate('dueDate', value)}
            />
          ),
        },
        {
          id: 'updated',
          icon: <History {...ICON_PROPS} />,
          label: dictionary(EnumAppDictionary.tsk.SPRINT_UPDATED_AT),
          value: formatSprintDate(sprint.updatedAt, language),
        },
        {
          id: 'created',
          icon: <Calendar {...ICON_PROPS} />,
          label: dictionary(EnumAppDictionary.tsk.SPRINT_CREATED_AT),
          value: formatSprintDate(sprint.createdAt, language),
        },
      ]}
    />
  )
}
