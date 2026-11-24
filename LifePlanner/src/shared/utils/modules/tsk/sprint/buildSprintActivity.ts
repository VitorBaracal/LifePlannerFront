import type { ResponseGetSprintRowType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/types/ResponseGetSprintRowType'
import { parseTaskDate } from '@/shared/utils/modules/tsk/task/resolveTaskDue'

/**
 * Created at: 22/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Activity entries of a sprint, built from the timestamps the API stores.
 */

export const SprintActivityKind = {
  CREATED: 'created',
  UPDATED: 'updated',
  COMPLETED: 'completed',
} as const

export type SprintActivityKind = (typeof SprintActivityKind)[keyof typeof SprintActivityKind]

export type SprintActivityEntry = {
  readonly kind: SprintActivityKind
  readonly at: Date
}

const SAME_MOMENT_MS = 60_000

function isSameMoment(left: Date, right: Date | null): boolean {
  return right != null && Math.abs(left.getTime() - right.getTime()) < SAME_MOMENT_MS
}

/**
 * Newest first. The last update is left out when it matches the creation or the completion.
 */
export function buildSprintActivity(sprint: ResponseGetSprintRowType): readonly SprintActivityEntry[] {
  const createdAt = parseTaskDate(sprint.createdAt)
  const completedAt = parseTaskDate(sprint.completedAt)
  const updatedAt = parseTaskDate(sprint.updatedAt)
  const entries: SprintActivityEntry[] = []

  if (createdAt != null) {
    entries.push({ kind: SprintActivityKind.CREATED, at: createdAt })
  }

  if (completedAt != null) {
    entries.push({ kind: SprintActivityKind.COMPLETED, at: completedAt })
  }

  if (updatedAt != null && !isSameMoment(updatedAt, createdAt) && !isSameMoment(updatedAt, completedAt)) {
    entries.push({ kind: SprintActivityKind.UPDATED, at: updatedAt })
  }

  return entries.sort((left, right) => right.at.getTime() - left.at.getTime())
}
