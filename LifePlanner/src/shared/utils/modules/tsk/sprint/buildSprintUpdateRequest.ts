import type { RequestPutSprintType } from '@/shared/types/api/modules/tsk/sprint/webServicePutSprint/structures/RequestPutSprintType'
import type { ResponseGetSprintRowType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/types/ResponseGetSprintRowType'

/**
 * Created at: 18/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: PUT body for a sprint. Only fields that differ from the loaded row are included.
 */

export type SprintUpdateDraft = {
  readonly name: string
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
 * Returns null when the draft matches the loaded sprint. `id` is always set.
 * A null field means "do not update", so an emptied date is left off the body.
 */
export function buildSprintUpdateRequest(
  sprint: ResponseGetSprintRowType,
  draft: SprintUpdateDraft,
): RequestPutSprintType | null {
  const request: {
    -readonly [Key in keyof RequestPutSprintType]: RequestPutSprintType[Key]
  } = { id: sprint.id }
  let changed = false

  if (!same(sprint.name, draft.name)) {
    request.name = draft.name
    changed = true
  }

  if (!same(sprint.description, draft.description)) {
    request.description = draft.description
    changed = true
  }

  if (!same(sprint.status, draft.status)) {
    request.status = draft.status
    changed = true
  }

  if (!same(sprint.priority, draft.priority)) {
    request.priority = draft.priority
    changed = true
  }

  if (!same(sprint.startDate, draft.startDate) && draft.startDate !== '') {
    request.startDate = draft.startDate
    changed = true
  }

  if (!same(sprint.dueDate, draft.dueDate) && draft.dueDate !== '') {
    request.dueDate = draft.dueDate
    changed = true
  }

  return changed ? request : null
}
