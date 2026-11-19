import { EnumSprintStatus } from '@/shared/enums/app/modules/tsk/EnumSprintStatus'
import { EnumTaskStatus } from '@/shared/enums/app/modules/tsk/EnumTaskStatus'
import type { BaseProgressTone } from '@/shared/types/app/components/core/progress/BaseProgressTypes'

/**
 * Created at: 16/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Sprint progress is finished tasks divided by every task of that sprint.
 */

export type SprintProgress = {
  readonly completed: number
  readonly total: number
  readonly percent: number
  readonly overdue: number
}

/** Status that counts as concluded. The total still includes every other status. */
export const SPRINT_PROGRESS_COMPLETED_STATUS = EnumTaskStatus.FINISHED

/**
 * Rounds finished / total to a percent. An empty sprint is 0.
 */
export function resolveSprintProgressPercent(completed: number, total: number): number {
  if (total <= 0) {
    return 0
  }

  return Math.round((completed / total) * 100)
}

function startOfLocalDay(date: Date): number {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
}

function daySpan(from: Date, to: Date): number {
  return Math.round((startOfLocalDay(to) - startOfLocalDay(from)) / 86_400_000)
}

/**
 * Bar tone for a sprint. Finished is green. An in-progress sprint behind its dates is warning.
 */
export function resolveSprintProgressTone(
  progress: SprintProgress,
  status: string,
  startDate: string | null | undefined,
  dueDate: string | null | undefined,
  now: Date = new Date(),
): BaseProgressTone {
  if (progress.percent >= 100 || status === EnumSprintStatus.FINISHED) {
    return 'success'
  }

  if (
    status !== EnumSprintStatus.IN_PROGRESS ||
    startDate == null ||
    startDate === '' ||
    dueDate == null ||
    dueDate === ''
  ) {
    return 'primary'
  }

  const start = new Date(startDate)
  const due = new Date(dueDate)

  if (Number.isNaN(start.getTime()) || Number.isNaN(due.getTime())) {
    return 'primary'
  }

  const span = Math.max(1, daySpan(start, due))
  const elapsed = Math.min(1, Math.max(0, daySpan(start, now) / span))

  if (progress.percent / 100 + 0.15 < elapsed) {
    return 'warning'
  }

  return 'primary'
}

/**
 * Builds the progress snapshot from the two task counts. Overdue is optional.
 */
export function resolveSprintProgress(
  completed: number,
  total: number,
  overdue = 0,
): SprintProgress {
  return {
    completed,
    total,
    percent: resolveSprintProgressPercent(completed, total),
    overdue,
  }
}
