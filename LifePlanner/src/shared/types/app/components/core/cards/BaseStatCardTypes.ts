import type { ReactNode } from 'react'
import type { BaseCardVariant } from '@/shared/types/app/components/core/cards/BaseCardTypes'

/**
 * Created at: 29/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Type definitions for the {@link BaseStatCard} KPI metric card.
 */

export type BaseStatCardProps = {
  readonly icon: ReactNode
  readonly title: string
  readonly value: ReactNode
  readonly caption: string
  readonly variant?: BaseCardVariant
  readonly className?: string
}
