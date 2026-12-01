import type { AppDictionaryId } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import {
  EnumTaskActivityAction,
  EnumTaskActivityActionRegistry,
  isTaskActivityAction,
} from '@/shared/enums/app/modules/tsk/EnumTaskActivityAction'
import { EnumSprintPriorityRegistry, isSprintPriority } from '@/shared/enums/app/modules/tsk/EnumSprintPriority'
import { EnumTaskStatusRegistry, isTaskStatus } from '@/shared/enums/app/modules/tsk/EnumTaskStatus'
import type {
  ResponseGetTaskActivityLogChangeType,
  ResponseGetTaskActivityLogRowType,
} from '@/shared/types/api/modules/tsk/taskActivityLog/webServiceGetTaskActivityLog/types/ResponseGetTaskActivityLogRowType'
import { parseTaskDate } from '@/shared/utils/modules/tsk/task/resolveTaskDue'

/**
 * Created at: 30/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Resolves getTaskActivityLog rows into activity labels, pill values, and marker tones.
 */

const HIDDEN_FIELDS = new Set(['completedAt'])

const DATE_FIELDS = new Set(['startDate', 'dueDate'])

const FIELD_LABEL: Record<string, AppDictionaryId> = {
  title: EnumAppDictionary.tsk.TASK_TITLE,
  description: EnumAppDictionary.tsk.TASK_DESCRIPTION,
  status: EnumAppDictionary.tsk.TASK_STATUS,
  priority: EnumAppDictionary.tsk.TASK_PRIORITY,
  startDate: EnumAppDictionary.tsk.TASK_START_DATE,
  dueDate: EnumAppDictionary.tsk.TASK_DUE_DATE,
  sprint: EnumAppDictionary.tsk.TASK_SPRINT,
}

export type TaskActivityPillTone = string

export type TaskActivityPill = {
  readonly label: string
  readonly tone?: TaskActivityPillTone
  readonly value?: string
  readonly kind: 'status' | 'priority' | 'plain'
}

export type TaskActivityChangeView = {
  readonly field: string
  readonly fieldLabel: string
  readonly from: TaskActivityPill
  readonly to: TaskActivityPill
}

type Dictionary = (id: AppDictionaryId, values?: Record<string, string>) => string

export type TaskActivitySessionUser = {
  readonly id: number
  readonly name: string
}

/**
 * Parses an activity timestamp. Extra fractional digits from the API are trimmed before parsing.
 */
export function parseTaskActivityInstant(value: string | null | undefined): Date | null {
  if (value == null || value === '') {
    return null
  }

  return parseTaskDate(value.replace(/(\.\d{3})\d+/, '$1'))
}

/**
 * Newest first. Equal timestamps keep the higher id first, matching the service order.
 */
export function compareTaskActivityRows(
  left: ResponseGetTaskActivityLogRowType,
  right: ResponseGetTaskActivityLogRowType,
): number {
  const leftAt = parseTaskActivityInstant(left.createdAt)?.getTime() ?? 0
  const rightAt = parseTaskActivityInstant(right.createdAt)?.getTime() ?? 0

  if (leftAt !== rightAt) {
    return rightAt - leftAt
  }

  return right.id - left.id
}

/**
 * Actor display name. Uses the nested user name, or the session name when the id matches.
 */
export function resolveTaskActivityActorName(
  user: ResponseGetTaskActivityLogRowType['user'] | null | undefined,
  sessionUser: TaskActivitySessionUser | null | undefined,
  fallback: string,
): string {
  if (user != null && typeof user === 'object') {
    const name = user.name?.trim()

    if (name) {
      return name
    }

    if (sessionUser != null && user.id === sessionUser.id) {
      return sessionUser.name.trim() || fallback
    }
  }

  if (typeof user === 'number' && sessionUser != null && user === sessionUser.id) {
    return sessionUser.name.trim() || fallback
  }

  return fallback
}

/**
 * Marker tone for the activity rail. Uses the new status or priority value when the row changed one.
 */
export function resolveTaskActivityMarkerTone(
  action: string,
  changes: readonly ResponseGetTaskActivityLogChangeType[] | null | undefined,
): string | undefined {
  if (action === EnumTaskActivityAction.FINISHED) {
    return 'finished'
  }

  const preferredField =
    action === EnumTaskActivityAction.STATUS_CHANGED
      ? 'status'
      : action === EnumTaskActivityAction.PRIORITY_CHANGED
        ? 'priority'
        : null

  if (preferredField != null) {
    const preferred = (changes ?? []).find((change) => change.field === preferredField)
    const tone = resolveMarkerToneFromChange(preferred)

    if (tone != null) {
      return tone
    }
  }

  for (const change of changes ?? []) {
    const tone = resolveMarkerToneFromChange(change)

    if (tone != null) {
      return tone
    }
  }

  return undefined
}

function resolveMarkerToneFromChange(
  change: ResponseGetTaskActivityLogChangeType | undefined,
): string | undefined {
  if (change == null || change.newValue == null) {
    return undefined
  }

  if (change.field === 'status' && isTaskStatus(change.newValue)) {
    return change.newValue.toLowerCase().replace(/_/g, '-')
  }

  if (change.field === 'priority' && isSprintPriority(change.newValue)) {
    return change.newValue.toLowerCase()
  }

  return undefined
}

/**
 * Sentence for the action title. An unknown action uses the generic update sentence.
 */
export function resolveTaskActivityActionLabel(action: string): AppDictionaryId {
  if (isTaskActivityAction(action)) {
    return EnumTaskActivityActionRegistry[action].label
  }

  return EnumAppDictionary.tsk.TASK_ACTIVITY_UPDATED
}

/**
 * Change rows shown under the title. Creation and completedAt writes stay out of the list.
 */
export function buildTaskActivityChanges(
  action: string,
  changes: readonly ResponseGetTaskActivityLogChangeType[],
  dictionary: Dictionary,
  language: string,
): readonly TaskActivityChangeView[] {
  if (action === EnumTaskActivityAction.CREATED) {
    return []
  }

  return (changes ?? []).flatMap((change) => {
    if (HIDDEN_FIELDS.has(change.field)) {
      return []
    }

    const fieldLabelId = FIELD_LABEL[change.field]

    if (fieldLabelId == null) {
      return []
    }

    return [
      {
        field: change.field,
        fieldLabel: dictionary(fieldLabelId),
        from: resolveActivityPill(change.field, normalizeActivityValue(change.oldValue), dictionary, language),
        to: resolveActivityPill(change.field, normalizeActivityValue(change.newValue), dictionary, language),
      },
    ]
  })
}

function normalizeActivityValue(value: string | null | undefined): string | null {
  if (value == null) {
    return null
  }

  const trimmed = String(value).trim()
  return trimmed === '' ? null : trimmed
}

function resolveActivityPill(
  field: string,
  value: string | null,
  dictionary: Dictionary,
  language: string,
): TaskActivityPill {
  if (value == null || value === '') {
    return {
      kind: 'plain',
      label: dictionary(EnumAppDictionary.tsk.TASK_ACTIVITY_NONE),
    }
  }

  if (field === 'status' && isTaskStatus(value)) {
    return {
      kind: 'status',
      value,
      label: dictionary(EnumTaskStatusRegistry[value].label),
      tone: value.toLowerCase().replace(/_/g, '-'),
    }
  }

  if (field === 'priority' && isSprintPriority(value)) {
    return {
      kind: 'priority',
      value,
      label: dictionary(EnumSprintPriorityRegistry[value].label),
      tone: value.toLowerCase(),
    }
  }

  if (DATE_FIELDS.has(field)) {
    const date = parseTaskActivityInstant(value)

    if (date == null) {
      return { kind: 'plain', label: value }
    }

    return {
      kind: 'plain',
      label: date.toLocaleDateString(language, { dateStyle: 'medium' }),
    }
  }

  return { kind: 'plain', label: value }
}
