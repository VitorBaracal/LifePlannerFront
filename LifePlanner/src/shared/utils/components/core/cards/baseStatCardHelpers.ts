import type { ReactNode } from 'react'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type {
  BaseStatCardDelta,
  BaseStatCardDeltaDirection,
} from '@/shared/types/app/components/core/cards/BaseStatCardTypes'

/**
 * Created at: 03/11/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Pure resolve helpers for {@link BaseStatCard} KPI delta / meta layout.
 */

const DEFAULT_FLAT_RATIO = 0.005

export type ResolveBaseStatCardDeltaOptions = {
  /** When true, a numeric decrease maps to success (`up`) — e.g. expenses. */
  readonly goodWhenDown?: boolean
  /** Absolute ratio below which the delta is treated as flat. Defaults to `0.005`. */
  readonly flatRatio?: number
  /** Locale for the percent label. Defaults to `undefined` (runtime default). */
  readonly locale?: string
  /** Maximum fraction digits for the percent label. Defaults to `1`. */
  readonly maximumFractionDigits?: number
}

export type ResolvedBaseStatCardDelta = {
  readonly direction: BaseStatCardDeltaDirection
  readonly trend: BaseStatCardDeltaDirection
  readonly value: string
}

/**
 * Builds the BEM class list for a delta chip from its semantic direction.
 */
export function resolveBaseStatCardDeltaClassName(
  direction: BaseStatCardDeltaDirection,
): string {
  return joinClassNames(
    'base-stat-card__delta',
    `base-stat-card__delta--${direction}`,
  )
}

/**
 * Resolves the arrow trend used by the delta chip (defaults to semantic direction).
 */
export function resolveBaseStatCardDeltaTrend(
  delta: BaseStatCardDelta,
): BaseStatCardDeltaDirection {
  return delta.trend ?? delta.direction
}

/**
 * Returns whether the KPI meta row should render (delta and/or caption present).
 */
export function resolveBaseStatCardHasMeta(
  delta: BaseStatCardDelta | undefined,
  caption: ReactNode | undefined,
): boolean {
  if (delta != null) {
    return true
  }

  if (caption == null || caption === false) {
    return false
  }

  if (typeof caption === 'string' && caption.trim() === '') {
    return false
  }

  return true
}

/**
 * Resolves semantic direction, physical trend, and a percent label from a
 * current / previous pair (LifePlanner.html `delta(cur, prev, goodWhenDown)`).
 * Returns `null` when `previous` is zero or non-finite.
 */
export function resolveBaseStatCardDelta(
  current: number,
  previous: number,
  options: ResolveBaseStatCardDeltaOptions = {},
): ResolvedBaseStatCardDelta | null {
  if (!Number.isFinite(current) || !Number.isFinite(previous) || previous === 0) {
    return null
  }

  const flatRatio = options.flatRatio ?? DEFAULT_FLAT_RATIO
  const ratio = (current - previous) / previous
  const rose = ratio >= 0
  const trend: BaseStatCardDeltaDirection =
    Math.abs(ratio) < flatRatio ? 'flat' : rose ? 'up' : 'down'

  let direction: BaseStatCardDeltaDirection = trend
  if (trend !== 'flat') {
    const good = options.goodWhenDown ? !rose : rose
    direction = good ? 'up' : 'down'
  }

  const percent = Math.abs(ratio * 100).toLocaleString(options.locale, {
    maximumFractionDigits: options.maximumFractionDigits ?? 1,
  })

  return {
    direction,
    trend,
    value: `${percent}%`,
  }
}
