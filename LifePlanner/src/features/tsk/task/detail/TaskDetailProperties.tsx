import { Calendar, CalendarCheck, CalendarClock, CircleDot, Clock, Flag, History, Tag, Zap } from 'lucide-react'
import { TskValueSelect } from '@/components/modules/tsk/dropdown/TskValueSelect'
import { RecordPropertiesPanel } from '@/components/shared/panel/RecordPropertiesPanel'
import { SprintPriorityBadge } from '@/features/tsk/sprint/SprintFieldBadge'
import { SprintPriorityIcon } from '@/features/tsk/sprint/SprintPriorityIcon'
import { TaskDetailDateField } from '@/features/tsk/task/detail/TaskDetailDateField'
import { TaskStatusBadge } from '@/features/tsk/task/TaskStatusBadge'
import { TaskStatusIcon } from '@/features/tsk/task/TaskStatusIcon'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { getSprintPriorityList } from '@/shared/enums/app/modules/tsk/EnumSprintPriority'
import { EnumTaskStatus, getTaskStatusList } from '@/shared/enums/app/modules/tsk/EnumTaskStatus'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { useAppLanguage } from '@/shared/hooks/app/useAppLanguage'
import type { TaskInlineSaveState } from '@/shared/hooks/modules/tsk/task/useTaskInlineSave'
import type { RequestPutTaskType } from '@/shared/types/api/modules/tsk/task/webServicePutTask/structures/RequestPutTaskType'
import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'
import { formatSprintDate } from '@/shared/utils/modules/tsk/sprint/formatSprintDate'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Task properties column. Each value reads like the card; its pencil edits it in place. Finishing goes through the page.
 */

const ICON_PROPS = { size: 16, strokeWidth: 2 }

const SAVE_NOTE = {
  idle: EnumAppDictionary.tsk.TASK_AUTOSAVE_IDLE,
  saving: EnumAppDictionary.tsk.TASK_AUTOSAVE_SAVING,
  saved: EnumAppDictionary.tsk.TASK_AUTOSAVE_SAVED,
  error: EnumAppDictionary.tsk.TASK_AUTOSAVE_ERROR,
}

export type TaskDetailPropertiesProps = {
  readonly saveState: TaskInlineSaveState
  readonly savingField: string | null
  readonly task: ResponseGetTaskRowType
  readonly sprintName?: string
  readonly onSave: (field: string, request: RequestPutTaskType) => Promise<boolean>
  readonly onFinish: () => void
}

export function TaskDetailProperties({
  saveState,
  savingField,
  task,
  sprintName,
  onSave,
  onFinish,
}: TaskDetailPropertiesProps) {
  const dictionary = useAppDictionary()
  const language = useAppLanguage()

  function editLabel(field: string) {
    return dictionary(EnumAppDictionary.tsk.TASK_EDIT_FIELD, { field: field.toLowerCase() })
  }

  function saveDate(field: 'startDate' | 'dueDate', value: string) {
    if (value !== '' && value !== task[field]) {
      void onSave(field, { id: task.id, [field]: value })
    }
  }

  const statusLabel = dictionary(EnumAppDictionary.tsk.TASK_STATUS)
  const priorityLabel = dictionary(EnumAppDictionary.tsk.TASK_PRIORITY)
  const dueLabel = dictionary(EnumAppDictionary.tsk.TASK_DUE_DATE)
  const startLabel = dictionary(EnumAppDictionary.tsk.TASK_START_DATE)

  return (
    <RecordPropertiesPanel
      className="task-detail-properties"
      title={dictionary(EnumAppDictionary.tsk.TASK_PROPERTIES)}
      footer={
        <p className={`task-detail-properties__note task-detail-properties__note--${saveState}`} role="status">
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
              value={task.status}
              display={<TaskStatusBadge status={task.status} />}
              label={statusLabel}
              options={getTaskStatusList().map((status) => ({
                id: status.id,
                label: dictionary(status.label),
                tone: status.id.toLowerCase().replace(/_/g, '-'),
                icon: <TaskStatusIcon status={status.id} />,
              }))}
              onChange={(next) => {
                if (next === task.status) {
                  return
                }

                if (next === EnumTaskStatus.FINISHED) {
                  onFinish()
                  return
                }

                void onSave('status', { id: task.id, status: next })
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
              value={task.priority}
              display={<SprintPriorityBadge priority={task.priority} />}
              label={priorityLabel}
              options={getSprintPriorityList().map((priority) => ({
                id: priority.id,
                label: dictionary(priority.label),
                tone: priority.id.toLowerCase(),
                icon: <SprintPriorityIcon priority={priority.id} />,
              }))}
              onChange={(next) => {
                if (next !== task.priority) {
                  void onSave('priority', { id: task.id, priority: next })
                }
              }}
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
              value={task.dueDate}
              emptyLabel={dictionary(EnumAppDictionary.tsk.TASK_DUE_NONE)}
              onChange={(value) => saveDate('dueDate', value)}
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
              value={task.startDate}
              emptyLabel={dictionary(EnumAppDictionary.tsk.TASK_START_NONE)}
              onChange={(value) => saveDate('startDate', value)}
            />
          ),
        },
        {
          id: 'sprint',
          icon: <Zap {...ICON_PROPS} />,
          label: dictionary(EnumAppDictionary.tsk.TASK_SPRINT),
          value: sprintName ?? '—',
        },
        {
          id: 'tags',
          icon: <Tag {...ICON_PROPS} />,
          label: dictionary(EnumAppDictionary.tsk.TASK_TAGS),
          value:
            task.tags.length > 0 ? (
              <ul className="task-record__tags">
                {task.tags.map((tag) => (
                  <li
                    key={tag.tag}
                    className="task-record__tag"
                    style={{ ['--task-tag-color' as string]: tag.color }}
                  >
                    {tag.name}
                  </li>
                ))}
              </ul>
            ) : (
              <span className="task-detail-properties__muted">{dictionary(EnumAppDictionary.tsk.TASK_TAGS_NONE)}</span>
            ),
        },
        {
          id: 'completed',
          icon: <CalendarCheck {...ICON_PROPS} />,
          label: dictionary(EnumAppDictionary.tsk.TASK_COMPLETED_AT),
          value: formatSprintDate(task.completedAt, language),
        },
        {
          id: 'updated',
          icon: <History {...ICON_PROPS} />,
          label: dictionary(EnumAppDictionary.tsk.TASK_UPDATED_AT),
          value: formatSprintDate(task.updatedAt, language),
        },
        {
          id: 'created',
          icon: <Clock {...ICON_PROPS} />,
          label: dictionary(EnumAppDictionary.tsk.SPRINT_CREATED_AT),
          value: formatSprintDate(task.createdAt, language),
        },
      ]}
    />
  )
}
