import { useEffect, useState, type FocusEvent } from 'react'
import { BaseAlert } from '@/components/core/alert/BaseAlert'
import { BaseChoiceChips } from '@/components/core/choicechips/BaseChoiceChips'
import { SprintPriorityIcon } from '@/features/tsk/sprint/SprintPriorityIcon'
import { BaseDateTimeField } from '@/components/core/inputs/BaseDateTimeField'
import { BaseTextArea } from '@/components/core/inputs/BaseTextArea'
import { BaseTextField } from '@/components/core/inputs/BaseTextField'
import { BaseDrawer } from '@/components/core/drawer/BaseDrawer'
import { ApiRequestError } from '@/shared/api/core/manager/ApiRequestError'
import { tskDispatcher } from '@/shared/api/modules/tsk/dispatcher/TskDispatcher'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import {
  getSprintPriorityList,
  isSprintPriority,
} from '@/shared/enums/app/modules/tsk/EnumSprintPriority'
import {
  getSprintStatusList,
  isSprintStatus,
} from '@/shared/enums/app/modules/tsk/EnumSprintStatus'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import type { RequestPutSprintType } from '@/shared/types/api/modules/tsk/sprint/webServicePutSprint/structures/RequestPutSprintType'
import type { ResponsePutSprintType } from '@/shared/types/api/modules/tsk/sprint/webServicePutSprint/structures/ResponsePutSprintType'
import type { ResponseGetSprintRowType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/types/ResponseGetSprintRowType'

/**
 * Created at: 17/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Sprint edit sheet. Saves each field with PUT when focus leaves it.
 */

export type SprintEditDrawerProps = {
  readonly sprint: ResponseGetSprintRowType | null
  readonly onClose: () => void
  readonly onUpdated: (sprint: ResponsePutSprintType) => void
}

type SprintDraft = {
  name: string
  description: string
  status: string
  priority: string
  startDate: string
  dueDate: string
}

function draftFromSprint(sprint: ResponseGetSprintRowType): SprintDraft {
  return {
    name: sprint.name,
    description: sprint.description,
    status: sprint.status,
    priority: sprint.priority,
    startDate: sprint.startDate ?? '',
    dueDate: sprint.dueDate ?? '',
  }
}

export function SprintEditDrawer({ sprint, onClose, onUpdated }: SprintEditDrawerProps) {
  const dictionary = useAppDictionary()
  const [draft, setDraft] = useState<SprintDraft | null>(null)
  const [saved, setSaved] = useState<SprintDraft | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (sprint == null) {
      setDraft(null)
      setSaved(null)
      setError(null)
      return
    }

    const next = draftFromSprint(sprint)
    setDraft(next)
    setSaved(next)
    setError(null)
  }, [sprint?.id])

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

  async function commit(patch: Partial<SprintDraft>, rollback: SprintDraft) {
    if (sprint == null) {
      return
    }

    const request: RequestPutSprintType = { id: sprint.id, ...patch }

    try {
      const updated = await tskDispatcher.updateSprint(request)
      const next = draftFromSprint(updated)
      setSaved(next)
      setDraft(next)
      setError(null)
      onUpdated(updated)
    } catch (caught) {
      setDraft(rollback)
      setError(
        caught instanceof ApiRequestError
          ? caught.message
          : dictionary(EnumAppDictionary.tsk.SPRINT_SAVE_FAILED),
      )
    }
  }

  function commitText(field: 'name' | 'description') {
    if (draft == null || saved == null) {
      return
    }

    const value = draft[field].trim()

    if (field === 'name' && value === '') {
      setDraft(saved)
      return
    }

    if (value === saved[field]) {
      return
    }

    void commit({ [field]: value }, saved)
  }

  function commitChoice(field: 'status' | 'priority', value: string) {
    if (saved == null || value === saved[field]) {
      setDraft((current) => (current == null ? current : { ...current, [field]: value }))
      return
    }

    setDraft((current) => (current == null ? current : { ...current, [field]: value }))
    void commit({ [field]: value }, saved)
  }

  function commitDate(field: 'startDate' | 'dueDate', value: string) {
    if (saved == null || value === '' || value === saved[field]) {
      setDraft((current) => (current == null ? current : { ...current, [field]: value }))
      return
    }

    setDraft((current) => (current == null ? current : { ...current, [field]: value }))
    void commit({ [field]: value }, saved)
  }

  function leaveField(event: FocusEvent<HTMLDivElement>, field: 'name' | 'description') {
    const next = event.relatedTarget
    if (next instanceof Node && event.currentTarget.contains(next)) {
      return
    }

    commitText(field)
  }

  return (
    <BaseDrawer
      width="detail"
      open={sprint != null}
      title={dictionary(EnumAppDictionary.tsk.SPRINT_EDIT)}
      onClose={onClose}
      panelClassName="sprint-edit-drawer"
    >
      {draft == null ? null : (
        <div className="sprint-edit-drawer__form">
          <div onBlur={(event) => leaveField(event, 'name')}>
            <BaseTextField
              name="name"
              label={dictionary(EnumAppDictionary.tsk.SPRINT_NAME)}
              value={draft.name}
              required
              onChange={(event) =>
                setDraft((current) =>
                  current == null ? current : { ...current, name: event.target.value },
                )
              }
            />
          </div>
          <div onBlur={(event) => leaveField(event, 'description')}>
            <BaseTextArea
              name="description"
              label={dictionary(EnumAppDictionary.tsk.SPRINT_DESCRIPTION)}
              value={draft.description}
              rows={4}
              onChange={(event) =>
                setDraft((current) =>
                  current == null ? current : { ...current, description: event.target.value },
                )
              }
            />
          </div>
          <BaseChoiceChips
            label={dictionary(EnumAppDictionary.tsk.SPRINT_STATUS)}
            options={statusOptions}
            value={isSprintStatus(draft.status) ? draft.status : null}
            onChange={(value) => commitChoice('status', value)}
          />
          <BaseChoiceChips
            label={dictionary(EnumAppDictionary.tsk.SPRINT_PRIORITY)}
            options={priorityOptions}
            value={isSprintPriority(draft.priority) ? draft.priority : null}
            onChange={(value) => commitChoice('priority', value)}
          />
          <BaseDateTimeField
            name="startDate"
            label={dictionary(EnumAppDictionary.tsk.SPRINT_START_DATE)}
            placeholder={dictionary(EnumAppDictionary.tsk.SPRINT_DATE_PLACEHOLDER)}
            value={draft.startDate}
            onChange={(value) => commitDate('startDate', value)}
          />
          <BaseDateTimeField
            name="dueDate"
            label={dictionary(EnumAppDictionary.tsk.SPRINT_DUE_DATE)}
            placeholder={dictionary(EnumAppDictionary.tsk.SPRINT_DATE_PLACEHOLDER)}
            value={draft.dueDate}
            onChange={(value) => commitDate('dueDate', value)}
          />
          {error ? <BaseAlert tone="error">{error}</BaseAlert> : null}
        </div>
      )}
    </BaseDrawer>
  )
}
