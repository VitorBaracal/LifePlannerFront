import { EnumSprintStatus, type SprintStatus } from '@/shared/enums/app/modules/tsk/EnumSprintStatus'
import type { ResponseGetSprintRowType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/types/ResponseGetSprintRowType'
import type { SprintProgress } from '@/shared/utils/modules/tsk/sprint/resolveSprintProgress'

/**
 * Created at: 18/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Places sprint bars on a scale centered on today, with a weekly axis.
 */

export type SprintGanttBar = {
  readonly id: number
  readonly name: string
  readonly status: string
  readonly percent: number
  readonly left: number
  readonly width: number
}

export type SprintGanttTick = {
  readonly at: number
  readonly time: number
}

export type SprintGanttLayout = {
  readonly bars: readonly SprintGanttBar[]
  readonly ticks: readonly SprintGanttTick[]
  readonly today: number | null
}

const DAY_MS = 24 * 60 * 60 * 1000
const WEEK_MS = 7 * DAY_MS
const MIN_WEEKS = 4

function readTime(value: string | null): number | null {
  if (value == null || value === '') {
    return null
  }

  const time = new Date(value).getTime()
  return Number.isNaN(time) ? null : time
}

function startOfLocalDay(date: Date): number {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime()
}

/**
 * Status tone used to color a bar. Unknown statuses use the launched tone.
 */
export function resolveSprintGanttStatus(status: string): SprintStatus {
  if (
    status === EnumSprintStatus.IN_PROGRESS ||
    status === EnumSprintStatus.SUSPENDED ||
    status === EnumSprintStatus.FINISHED ||
    status === EnumSprintStatus.LAUNCHED
  ) {
    return status
  }

  return EnumSprintStatus.LAUNCHED
}

/**
 * Percent positions from 0 to 100. Today is always the center.
 * The window grows in whole weeks so every dated sprint stays on the chart.
 */
export function resolveSprintGantt(
  rows: readonly ResponseGetSprintRowType[],
  progressById: ReadonlyMap<number, SprintProgress>,
  now: Date = new Date(),
): SprintGanttLayout {
  const dated = rows.flatMap((row) => {
    const start = readTime(row.startDate)
    const due = readTime(row.dueDate)
    const from = start ?? due
    const to = due ?? start

    if (from == null || to == null) {
      return []
    }

    return [{ row, from: Math.min(from, to), to: Math.max(from, to) }]
  })

  if (dated.length === 0) {
    return { bars: [], ticks: [], today: null }
  }

  const todayTime = startOfLocalDay(now)
  let furthest = MIN_WEEKS * WEEK_MS

  for (const entry of dated) {
    furthest = Math.max(furthest, Math.abs(entry.from - todayTime), Math.abs(entry.to - todayTime))
  }

  const weeks = Math.max(MIN_WEEKS, Math.ceil(furthest / WEEK_MS))
  const stepWeeks = weeks > 20 ? 4 : weeks > 10 ? 2 : 1
  const half = weeks * WEEK_MS
  const min = todayTime - half
  const span = half * 2
  const ticks: SprintGanttTick[] = []

  for (let offset = -weeks; offset <= weeks; offset += stepWeeks) {
    const time = todayTime + offset * WEEK_MS
    ticks.push({ at: ((time - min) / span) * 100, time })
  }

  const bars = dated.map(({ row, from, to }) => {
    const left = ((from - min) / span) * 100
    const right = ((to - min) / span) * 100
    const clampedLeft = Math.max(0, Math.min(left, 100))
    const clampedRight = Math.max(clampedLeft, Math.min(right, 100))

    return {
      id: row.id,
      name: row.name,
      status: resolveSprintGanttStatus(row.status),
      percent: progressById.get(row.id)?.percent ?? 0,
      left: clampedLeft,
      width: Math.max(clampedRight - clampedLeft, 1.5),
    }
  })

  return {
    bars,
    ticks,
    today: 50,
  }
}
