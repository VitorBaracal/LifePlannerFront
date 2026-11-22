import { EnumAppDictionary, type AppDictionaryId } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Enum responsible for the sections of the task detail page.
 */
export const EnumTaskDetailSection = {
  CHECKLIST: 'checklist',
  SUBTASKS: 'subtasks',
  NOTES: 'notes',
  ATTACHMENTS: 'attachments',
  ACTIVITY: 'activity',
} as const

export type TaskDetailSection = (typeof EnumTaskDetailSection)[keyof typeof EnumTaskDetailSection]

export type TaskDetailSectionDefinition = {
  readonly id: TaskDetailSection
  readonly label: AppDictionaryId
  readonly available: boolean
}

/**
 * Registry of task detail sections. A section shows on the page only when `available` is true
 * and the page knows how to render its id.
 */
export const EnumTaskDetailSectionRegistry: Record<TaskDetailSection, TaskDetailSectionDefinition> = {
  [EnumTaskDetailSection.CHECKLIST]: {
    id: EnumTaskDetailSection.CHECKLIST,
    label: EnumAppDictionary.tsk.TASK_SECTION_CHECKLIST,
    available: false,
  },
  [EnumTaskDetailSection.SUBTASKS]: {
    id: EnumTaskDetailSection.SUBTASKS,
    label: EnumAppDictionary.tsk.TASK_SECTION_SUBTASKS,
    available: false,
  },
  [EnumTaskDetailSection.NOTES]: {
    id: EnumTaskDetailSection.NOTES,
    label: EnumAppDictionary.tsk.TASK_SECTION_NOTES,
    available: false,
  },
  [EnumTaskDetailSection.ATTACHMENTS]: {
    id: EnumTaskDetailSection.ATTACHMENTS,
    label: EnumAppDictionary.tsk.TASK_SECTION_ATTACHMENTS,
    available: false,
  },
  [EnumTaskDetailSection.ACTIVITY]: {
    id: EnumTaskDetailSection.ACTIVITY,
    label: EnumAppDictionary.tsk.TASK_SECTION_ACTIVITY,
    available: true,
  },
}

/**
 * Returns the available sections in page order. Activity closes the list.
 */
export function getTaskDetailSectionList(): readonly TaskDetailSectionDefinition[] {
  return [
    EnumTaskDetailSectionRegistry[EnumTaskDetailSection.CHECKLIST],
    EnumTaskDetailSectionRegistry[EnumTaskDetailSection.SUBTASKS],
    EnumTaskDetailSectionRegistry[EnumTaskDetailSection.NOTES],
    EnumTaskDetailSectionRegistry[EnumTaskDetailSection.ATTACHMENTS],
    EnumTaskDetailSectionRegistry[EnumTaskDetailSection.ACTIVITY],
  ].filter((section) => section.available)
}
