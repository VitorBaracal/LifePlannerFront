import { useEffect, useState } from 'react'
import { BaseAlert } from '@/components/core/alert/BaseAlert'
import { BaseChoiceChips } from '@/components/core/choicechips/BaseChoiceChips'
import { BaseDateTimeField } from '@/components/core/inputs/BaseDateTimeField'
import { BaseTextArea } from '@/components/core/inputs/BaseTextArea'
import { BaseTextField } from '@/components/core/inputs/BaseTextField'
import { CreateModal } from '@/components/shared/modal/CreateModal'
import { SprintPriorityIcon } from '@/features/tsk/sprint/SprintPriorityIcon'
import { TaskSprintPicker } from '@/features/tsk/task/TaskSprintPicker'
import { TaskStatusIcon } from '@/features/tsk/task/TaskStatusIcon'
import { ApiRequestError } from '@/shared/api/core/manager/ApiRequestError'
import { tskDispatcher } from '@/shared/api/modules/tsk/dispatcher/TskDispatcher'
import { toastManager } from '@/shared/core/toast/ToastManagerInstance'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { EnumToastRegistry } from '@/shared/enums/app/core/toast/EnumToastRegistry'
import {
  EnumSprintPriority,
  getSprintPriorityList,
  isSprintPriority,
} from '@/shared/enums/app/modules/tsk/EnumSprintPriority'
import {
  EnumTaskStatus,
  getTaskStatusList,
  isTaskStatus,
} from '@/shared/enums/app/modules/tsk/EnumTaskStatus'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import type { ResponseGetSprintRowType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/types/ResponseGetSprintRowType'
import type { RequestPostTaskType } from '@/shared/types/api/modules/tsk/task/webServicePostTask/structures/RequestPostTaskType'
import type { ResponsePutTaskType } from '@/shared/types/api/modules/tsk/task/webServicePutTask/structures/ResponsePutTaskType'
import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'
import { buildTaskUpdateRequest } from '@/shared/utils/modules/tsk/task/buildTaskUpdateRequest'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Task form for create and edit. Create picks the sprint. Edit keeps the sprint and can change the status, except to finished.
 */

export type CreateTaskFormProps = {
  readonly open: boolean
  readonly task?: ResponseGetTaskRowType | null
  readonly initialSprint?: number | null
  readonly sprints: readonly ResponseGetSprintRowType[]
  readonly onClose: () => void
  readonly onCreated: () => void
  readonly onUpdated: (task: ResponsePutTaskType) => void
}

export function CreateTaskForm({
  open,
  task = null,
  initialSprint = null,
  sprints,
  onClose,
  onCreated,
  onUpdated,
}: CreateTaskFormProps) {
  const dictionary = useAppDictionary()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [sprint, setSprint] = useState('')
  const [priority, setPriority] = useState<string>(EnumSprintPriority.MEDIUM)
  const [status, setStatus] = useState<string>(EnumTaskStatus.LAUNCHED)
  const [startDate, setStartDate] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!open) {
      return
    }

    if (task != null) {
      setTitle(task.title)
      setDescription(task.description ?? '')
      setSprint(String(task.sprint))
      setPriority(isSprintPriority(task.priority) ? task.priority : EnumSprintPriority.MEDIUM)
      setStatus(task.status)
      setStartDate(task.startDate ?? '')
      setDueDate(task.dueDate ?? '')
    } else {
      setTitle('')
      setDescription('')
      setSprint(initialSprint == null ? '' : String(initialSprint))
      setPriority(EnumSprintPriority.MEDIUM)
      setStatus(EnumTaskStatus.LAUNCHED)
      setStartDate('')
      setDueDate('')
    }

    setSubmitting(false)
    setError(null)
  }, [initialSprint, open, task])

  const statusOptions = getTaskStatusList()
    .filter((item) => item.id !== EnumTaskStatus.FINISHED)
    .map((item) => ({
      id: item.id,
      label: dictionary(item.label),
      tone: item.id.toLowerCase().replace(/_/g, '-'),
      icon: <TaskStatusIcon status={item.id} />,
    }))
  const priorityOptions = getSprintPriorityList().map((item) => ({
    id: item.id,
    label: dictionary(item.label),
    tone: item.id.toLowerCase(),
    icon: <SprintPriorityIcon priority={item.id} />,
  }))
  const draft = {
    title: title.trim(),
    description: description.trim(),
    status,
    priority,
    startDate,
    dueDate,
  }
  const updateRequest = task == null ? null : buildTaskUpdateRequest(task, draft)
  const submitDisabled =
    draft.title === '' ||
    !isSprintPriority(priority) ||
    (task == null && sprint === '') ||
    (task != null && updateRequest == null)

  async function handleSubmit() {
    setSubmitting(true)
    setError(null)

    try {
      if (task != null) {
        if (updateRequest == null) {
          setSubmitting(false)
          return
        }

        const updated = await tskDispatcher.updateTask(updateRequest)
        setSubmitting(false)
        toastManager.showToast(
          EnumToastRegistry.Success,
          dictionary(EnumAppDictionary.tsk.TASK_UPDATED_TOAST),
          updated.title,
        )
        onUpdated(updated)
        return
      }

      const request: RequestPostTaskType = {
        sprint: Number(sprint),
        title: draft.title,
        priority,
        ...(draft.description ? { description: draft.description } : {}),
        ...(startDate ? { startDate } : {}),
        ...(dueDate ? { dueDate } : {}),
      }
      const created = await tskDispatcher.createTask(request)
      setSubmitting(false)
      toastManager.showToast(
        EnumToastRegistry.Success,
        dictionary(EnumAppDictionary.tsk.TASK_CREATED_TOAST),
        created.title,
      )
      onCreated()
    } catch (caught) {
      setSubmitting(false)
      setError(
        caught instanceof ApiRequestError
          ? caught.message
          : dictionary(
              task != null
                ? EnumAppDictionary.tsk.TASK_SAVE_FAILED
                : EnumAppDictionary.tsk.TASK_CREATE_FAILED,
            ),
      )
    }
  }

  return (
    <CreateModal
      open={open}
      title={dictionary(task != null ? EnumAppDictionary.tsk.TASK_EDIT_TITLE : EnumAppDictionary.tsk.QUICK_NEW_TASK)}
      submitLabel={dictionary(task != null ? EnumAppDictionary.tsk.SPRINT_SAVE : EnumAppDictionary.tsk.SPRINT_CREATE)}
      submittingLabel={dictionary(task != null ? EnumAppDictionary.tsk.SPRINT_SAVING : EnumAppDictionary.tsk.SPRINT_CREATING)}
      submitting={submitting}
      submitDisabled={submitDisabled}
      onClose={onClose}
      onSubmit={handleSubmit}
    >
      <div className="create-sprint-modal">
        <div className="create-sprint-modal__grid">
          <BaseTextField
            className="create-sprint-modal__field--full"
            name="title"
            label={dictionary(EnumAppDictionary.tsk.TASK_TITLE)}
            placeholder={dictionary(EnumAppDictionary.tsk.TASK_TITLE_PLACEHOLDER)}
            value={title}
            required
            onChange={(event) => setTitle(event.target.value)}
          />
          <TaskSprintPicker
            className="create-sprint-modal__field--full"
            locked={task != null}
            required={task == null}
            value={sprint}
            sprints={sprints}
            label={dictionary(EnumAppDictionary.tsk.TASK_SPRINT)}
            hint={task != null ? dictionary(EnumAppDictionary.tsk.TASK_SPRINT_LOCKED) : undefined}
            onChange={setSprint}
          />
          <BaseTextArea
            className="create-sprint-modal__field--full"
            name="description"
            label={dictionary(EnumAppDictionary.tsk.TASK_DESCRIPTION)}
            placeholder={dictionary(EnumAppDictionary.tsk.TASK_DESCRIPTION_PLACEHOLDER)}
            value={description}
            rows={4}
            onChange={(event) => setDescription(event.target.value)}
          />
          {task != null ? (
            <BaseChoiceChips
              className="create-sprint-modal__field--full"
              label={dictionary(EnumAppDictionary.tsk.TASK_STATUS)}
              options={statusOptions}
              value={isTaskStatus(status) && status !== EnumTaskStatus.FINISHED ? status : null}
              onChange={setStatus}
            />
          ) : null}
          <BaseChoiceChips
            className="create-sprint-modal__field--full"
            label={dictionary(EnumAppDictionary.tsk.TASK_PRIORITY)}
            options={priorityOptions}
            value={isSprintPriority(priority) ? priority : null}
            onChange={setPriority}
          />
          <BaseDateTimeField
            name="startDate"
            label={dictionary(EnumAppDictionary.tsk.TASK_START_DATE)}
            placeholder={dictionary(EnumAppDictionary.tsk.SPRINT_DATE_PLACEHOLDER)}
            value={startDate}
            onChange={setStartDate}
          />
          <BaseDateTimeField
            name="dueDate"
            label={dictionary(EnumAppDictionary.tsk.TASK_DUE_DATE)}
            placeholder={dictionary(EnumAppDictionary.tsk.SPRINT_DATE_PLACEHOLDER)}
            value={dueDate}
            onChange={setDueDate}
          />
        </div>
        {error ? <BaseAlert tone="error">{error}</BaseAlert> : null}
      </div>
    </CreateModal>
  )
}
