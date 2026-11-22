import type { RequestPutTaskType } from '@/shared/types/api/modules/tsk/task/webServicePutTask/structures/RequestPutTaskType'
import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: PUT body for a task. Only fields that differ from the loaded row are included.
 */

export type TaskUpdateDraft = {
  readonly title: string
  readonly description: string
  readonly status: string
  readonly priority: string
  readonly startDate: string
  readonly dueDate: string
}

function same(stored: string | null | undefined, next: string): boolean {
  return (stored ?? '') === next
}

/**
 * Returns null when the draft matches the loaded task. `id` is always set.
 * An emptied date is left off the body, because a missing field means "do not update".
 */
export function buildTaskUpdateRequest(
  task: ResponseGetTaskRowType,
  draft: TaskUpdateDraft,
): RequestPutTaskType | null {
  const request: {
    -readonly [Key in keyof RequestPutTaskType]: RequestPutTaskType[Key]
  } = { id: task.id }
  let changed = false

  if (!same(task.title, draft.title)) {
    request.title = draft.title
    changed = true
  }

  if (!same(task.description, draft.description)) {
    request.description = draft.description
    changed = true
  }

  if (!same(task.status, draft.status)) {
    request.status = draft.status
    changed = true
  }

  if (!same(task.priority, draft.priority)) {
    request.priority = draft.priority
    changed = true
  }

  if (!same(task.startDate, draft.startDate) && draft.startDate !== '') {
    request.startDate = draft.startDate
    changed = true
  }

  if (!same(task.dueDate, draft.dueDate) && draft.dueDate !== '') {
    request.dueDate = draft.dueDate
    changed = true
  }

  return changed ? request : null
}
