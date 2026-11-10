import type { ReactNode } from 'react'
import type { BaseCardVariant } from '@/shared/types/app/components/core/cards/BaseCardTypes'

/**
 * Created at: 29/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Type definitions for the {@link BaseStatCard} KPI metric card (.kpi / .delta).
 */

export type BaseStatCardDeltaDirection = 'up' | 'down' | 'flat'

export type BaseStatCardDelta = {
  readonly direction: BaseStatCardDeltaDirection
  readonly value: ReactNode
  readonly trend?: BaseStatCardDeltaDirection
}

export type BaseStatCardProps = {
  readonly variant?: BaseCardVariant
  readonly value: ReactNode
  readonly title: string
  readonly icon: ReactNode
  readonly caption?: ReactNode
  readonly delta?: BaseStatCardDelta
  readonly className?: string
}
