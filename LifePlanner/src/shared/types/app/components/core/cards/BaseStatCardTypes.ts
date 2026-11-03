import type { ReactNode } from 'react'
import type { BaseCardVariant } from '@/shared/types/app/components/core/cards/BaseCardTypes'

/**
 * Created at: 29/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Type definitions for the {@link BaseStatCard} KPI metric card (.kpi / .delta).
 */

/**
 * Semantic delta tone aligned with LifePlanner.html `.delta--up|down|flat`
 * (success / danger / muted).
 */
export type BaseStatCardDeltaDirection = 'up' | 'down' | 'flat'

/**
 * Optional comparison chip rendered in the KPI meta row.
 */
export type BaseStatCardDelta = {
  /**
   * Semantic color tone: `up` → success, `down` → danger, `flat` → muted.
   */
  readonly direction: BaseStatCardDeltaDirection
  /** Percent or absolute change label (e.g. `12.5%`). */
  readonly value: ReactNode
  /**
   * Physical trend arrow. Defaults to {@link BaseStatCardDelta.direction}.
   * Use when tone and arrow diverge (e.g. expenses where a decrease is success).
   */
  readonly trend?: BaseStatCardDeltaDirection
}

/**
 * Props for {@link BaseStatCard}. Additive fields (`delta`) keep existing call sites valid.
 */
export type BaseStatCardProps = {
  /** Leading glyph beside the label (muted stroke icon in the HTML contract). */
  readonly icon: ReactNode
  /** Metric name (KPI label). */
  readonly title: string
  /** Primary highlighted value (supports nested `<small>` for units). */
  readonly value: ReactNode
  /**
   * Supporting meta copy after an optional delta (e.g. "vs. last month").
   * Optional for delta-only rows; string call sites remain valid.
   */
  readonly caption?: ReactNode
  /** Optional semantic delta chip (`.delta--up|down|flat`). */
  readonly delta?: BaseStatCardDelta
  /** {@link BaseCard} shell variant. Defaults to `outlined`. */
  readonly variant?: BaseCardVariant
  readonly className?: string
}
