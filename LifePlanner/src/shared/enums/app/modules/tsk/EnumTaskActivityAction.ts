import { EnumAppDictionary, type AppDictionaryId } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'

/**
 * Created at: 30/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Enum responsible for task activity actions stored by getTaskActivityLog.
 */

export const EnumTaskActivityAction = {
  CREATED: 'CREATED',
  UPDATED: 'UPDATED',
  STATUS_CHANGED: 'STATUS_CHANGED',
  PRIORITY_CHANGED: 'PRIORITY_CHANGED',
  FINISHED: 'FINISHED',
  ATTACHMENT_ADDED: 'ATTACHMENT_ADDED',
  NOTE_ADDED: 'NOTE_ADDED',
  CHECKPOINT_STARTED: 'CHECKPOINT_STARTED',
  CHECKPOINT_ENDED: 'CHECKPOINT_ENDED',
} as const

export type TaskActivityAction = (typeof EnumTaskActivityAction)[keyof typeof EnumTaskActivityAction]

export type TaskActivityActionDefinition = {
  readonly id: TaskActivityAction
  readonly label: AppDictionaryId
}

/**
 * Registry of task activity actions. {@link EnumTaskActivityAction.FINISHED} is the concluded marker.
 */
export const EnumTaskActivityActionRegistry: Record<TaskActivityAction, TaskActivityActionDefinition> = {
  [EnumTaskActivityAction.CREATED]: {
    id: EnumTaskActivityAction.CREATED,
    label: EnumAppDictionary.tsk.TASK_ACTIVITY_CREATED,
  },
  [EnumTaskActivityAction.UPDATED]: {
    id: EnumTaskActivityAction.UPDATED,
    label: EnumAppDictionary.tsk.TASK_ACTIVITY_UPDATED,
  },
  [EnumTaskActivityAction.STATUS_CHANGED]: {
    id: EnumTaskActivityAction.STATUS_CHANGED,
    label: EnumAppDictionary.tsk.TASK_ACTIVITY_STATUS,
  },
  [EnumTaskActivityAction.PRIORITY_CHANGED]: {
    id: EnumTaskActivityAction.PRIORITY_CHANGED,
    label: EnumAppDictionary.tsk.TASK_ACTIVITY_PRIORITY,
  },
  [EnumTaskActivityAction.FINISHED]: {
    id: EnumTaskActivityAction.FINISHED,
    label: EnumAppDictionary.tsk.TASK_ACTIVITY_COMPLETED,
  },
  [EnumTaskActivityAction.ATTACHMENT_ADDED]: {
    id: EnumTaskActivityAction.ATTACHMENT_ADDED,
    label: EnumAppDictionary.tsk.TASK_ACTIVITY_ATTACHMENT,
  },
  [EnumTaskActivityAction.NOTE_ADDED]: {
    id: EnumTaskActivityAction.NOTE_ADDED,
    label: EnumAppDictionary.tsk.TASK_ACTIVITY_NOTE,
  },
  [EnumTaskActivityAction.CHECKPOINT_STARTED]: {
    id: EnumTaskActivityAction.CHECKPOINT_STARTED,
    label: EnumAppDictionary.tsk.TASK_ACTIVITY_CHECKPOINT_STARTED,
  },
  [EnumTaskActivityAction.CHECKPOINT_ENDED]: {
    id: EnumTaskActivityAction.CHECKPOINT_ENDED,
    label: EnumAppDictionary.tsk.TASK_ACTIVITY_CHECKPOINT_ENDED,
  },
}

/**
 * True when `value` is a persisted task activity action.
 */
export function isTaskActivityAction(value: string | null | undefined): value is TaskActivityAction {
  return (
    value === EnumTaskActivityAction.CREATED ||
    value === EnumTaskActivityAction.UPDATED ||
    value === EnumTaskActivityAction.STATUS_CHANGED ||
    value === EnumTaskActivityAction.PRIORITY_CHANGED ||
    value === EnumTaskActivityAction.FINISHED ||
    value === EnumTaskActivityAction.ATTACHMENT_ADDED ||
    value === EnumTaskActivityAction.NOTE_ADDED ||
    value === EnumTaskActivityAction.CHECKPOINT_STARTED ||
    value === EnumTaskActivityAction.CHECKPOINT_ENDED
  )
}
