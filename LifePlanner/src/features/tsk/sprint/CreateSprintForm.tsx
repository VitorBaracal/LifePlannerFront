import { useEffect, useState } from 'react'
import { BaseAlert } from '@/components/core/alert/BaseAlert'
import { BaseChoiceChips } from '@/components/core/choicechips/BaseChoiceChips'
import { SprintPriorityIcon } from '@/features/tsk/sprint/SprintPriorityIcon'
import { BaseDateTimeField } from '@/components/core/inputs/BaseDateTimeField'
import { BaseTextArea } from '@/components/core/inputs/BaseTextArea'
import { BaseTextField } from '@/components/core/inputs/BaseTextField'
import { CreateModal } from '@/components/shared/modal/CreateModal'
import { ApiRequestError } from '@/shared/api/core/manager/ApiRequestError'
import { tskDispatcher } from '@/shared/api/modules/tsk/dispatcher/TskDispatcher'
import { EnumToastRegistry } from '@/shared/enums/app/core/toast/EnumToastRegistry'
import { toastManager } from '@/shared/core/toast/ToastManagerInstance'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import {
  EnumSprintPriority,
  getSprintPriorityList,
  isSprintPriority,
} from '@/shared/enums/app/modules/tsk/EnumSprintPriority'
import {
  EnumSprintStatus,
  getSprintStatusList,
  isSprintStatus,
} from '@/shared/enums/app/modules/tsk/EnumSprintStatus'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import type { RequestPostSprintType } from '@/shared/types/api/modules/tsk/sprint/webServicePostSprint/structures/RequestPostSprintType'
import type { ResponseGetSprintRowType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/types/ResponseGetSprintRowType'
import { buildSprintUpdateRequest } from '@/shared/utils/modules/tsk/sprint/buildSprintUpdateRequest'

/**
 * Created at: 15/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Sprint form for create and edit. Create leaves status to the server. Edit can change it.
 */

export type CreateSprintFormProps = {
  readonly open: boolean
  readonly sprint?: ResponseGetSprintRowType | null
  readonly onClose: () => void
  readonly onCreated: () => void
  readonly onUpdated: (sprint: ResponseGetSprintRowType) => void
}

export function CreateSprintForm({
  open,
  sprint = null,
  onClose,
  onCreated,
  onUpdated,
}: CreateSprintFormProps) {
  const dictionary = useAppDictionary()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState<string>(EnumSprintPriority.MEDIUM)
  const [status, setStatus] = useState<string>(EnumSprintStatus.LAUNCHED)
  const [startDate, setStartDate] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!open) {
      return
    }

    if (sprint != null) {
      setName(sprint.name)
      setDescription(sprint.description)
      setPriority(isSprintPriority(sprint.priority) ? sprint.priority : EnumSprintPriority.MEDIUM)
      setStatus(isSprintStatus(sprint.status) ? sprint.status : EnumSprintStatus.LAUNCHED)
      setStartDate(sprint.startDate ?? '')
      setDueDate(sprint.dueDate ?? '')
    } else {
      setName('')
      setDescription('')
      setPriority(EnumSprintPriority.MEDIUM)
      setStatus(EnumSprintStatus.LAUNCHED)
      setStartDate('')
      setDueDate('')
    }

    setSubmitting(false)
    setError(null)
  }, [open, sprint])

  const statusOptions = getSprintStatusList().map((item) => ({
    id: item.id,
    label: dictionary(item.label),
    tone: item.id.toLowerCase().replace(/_/g, '-'),
  }))
  const priorityOptions = getSprintPriorityList().map((item) => ({
    id: item.id,
    label: dictionary(item.label),
    tone: item.id.toLowerCase(),
    icon: <SprintPriorityIcon priority={item.id} />,
  }))
  const draft = {
    name: name.trim(),
    description: description.trim(),
    status,
    priority,
    startDate,
    dueDate,
  }
  const updateRequest = sprint == null ? null : buildSprintUpdateRequest(sprint, draft)
  const submitDisabled =
    draft.name === '' ||
    draft.description === '' ||
    !isSprintPriority(priority) ||
    (sprint != null && updateRequest == null)

  async function handleSubmit() {
    const request: RequestPostSprintType = {
      name: draft.name,
      description: draft.description,
      priority,
      ...(startDate ? { startDate } : {}),
      ...(dueDate ? { dueDate } : {}),
    }

    setSubmitting(true)
    setError(null)

    try {
      if (sprint != null) {
        if (updateRequest == null) {
          setSubmitting(false)
          return
        }

        const updated = await tskDispatcher.updateSprint(updateRequest)
        setSubmitting(false)
        toastManager.showToast(
          EnumToastRegistry.Success,
          dictionary(EnumAppDictionary.tsk.SPRINT_UPDATED_TOAST),
          updated.name,
        )
        onUpdated(updated)
        return
      }

      const created = await tskDispatcher.createSprint(request)
      setSubmitting(false)
      toastManager.showToast(
        EnumToastRegistry.Success,
        dictionary(EnumAppDictionary.tsk.SPRINT_CREATED_TOAST),
        created.name,
      )
      onCreated()
    } catch (caught) {
      setSubmitting(false)
      setError(
        caught instanceof ApiRequestError
          ? caught.message
          : dictionary(
              sprint != null
                ? EnumAppDictionary.tsk.SPRINT_SAVE_FAILED
                : EnumAppDictionary.tsk.SPRINT_CREATE_FAILED,
            ),
      )
    }
  }

  return (
    <CreateModal
      open={open}
      title={dictionary(sprint != null ? EnumAppDictionary.tsk.SPRINT_EDIT_TITLE : EnumAppDictionary.tsk.SPRINT_NEW)}
      submitLabel={dictionary(sprint != null ? EnumAppDictionary.tsk.SPRINT_SAVE : EnumAppDictionary.tsk.SPRINT_CREATE)}
      submittingLabel={dictionary(sprint != null ? EnumAppDictionary.tsk.SPRINT_SAVING : EnumAppDictionary.tsk.SPRINT_CREATING)}
      submitting={submitting}
      submitDisabled={submitDisabled}
      onClose={onClose}
      onSubmit={handleSubmit}
    >
      <div className="create-sprint-modal">
        <div className="create-sprint-modal__grid">
          <BaseTextField
            className="create-sprint-modal__field--full"
            name="name"
            label={dictionary(EnumAppDictionary.tsk.SPRINT_NAME)}
            placeholder={dictionary(EnumAppDictionary.tsk.SPRINT_NAME_PLACEHOLDER)}
            value={name}
            required
            onChange={(event) => setName(event.target.value)}
          />
          <BaseTextArea
            className="create-sprint-modal__field--full"
            name="description"
            label={dictionary(EnumAppDictionary.tsk.SPRINT_DESCRIPTION)}
            placeholder={dictionary(EnumAppDictionary.tsk.SPRINT_DESCRIPTION_PLACEHOLDER)}
            value={description}
            rows={4}
            required
            onChange={(event) => setDescription(event.target.value)}
          />
          {sprint != null ? (
            <BaseChoiceChips
              className="create-sprint-modal__field--full"
              label={dictionary(EnumAppDictionary.tsk.SPRINT_STATUS)}
              options={statusOptions}
              value={isSprintStatus(status) ? status : null}
              onChange={setStatus}
            />
          ) : null}
          <BaseChoiceChips
            className="create-sprint-modal__field--full"
            label={dictionary(EnumAppDictionary.tsk.SPRINT_PRIORITY)}
            options={priorityOptions}
            value={isSprintPriority(priority) ? priority : null}
            onChange={setPriority}
          />
          <BaseDateTimeField
            name="startDate"
            label={dictionary(EnumAppDictionary.tsk.SPRINT_START_DATE)}
            placeholder={dictionary(EnumAppDictionary.tsk.SPRINT_DATE_PLACEHOLDER)}
            value={startDate}
            onChange={setStartDate}
          />
          <BaseDateTimeField
            name="dueDate"
            label={dictionary(EnumAppDictionary.tsk.SPRINT_DUE_DATE)}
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
