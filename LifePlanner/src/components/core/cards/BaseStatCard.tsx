import type { ReactNode } from 'react'
import { Minus, TrendingDown, TrendingUp } from 'lucide-react'
import { BaseCard } from '@/components/core/cards/BaseCard'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import {
  resolveBaseStatCardDeltaClassName,
  resolveBaseStatCardDeltaTrend,
  resolveBaseStatCardHasMeta,
} from '@/shared/utils/components/core/cards/baseStatCardHelpers'
import type {
  BaseStatCardDeltaDirection,
  BaseStatCardProps,
} from '@/shared/types/app/components/core/cards/BaseStatCardTypes'

/**
 * Created at: 29/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: KPI metric card (.kpi) with label, value, optional semantic delta, on {@link BaseCard}.
 */

const DELTA_ICON_PROPS = {
  className: 'base-stat-card__delta-icon',
  strokeWidth: 2.25,
  'aria-hidden': true as const,
}

/**
 * Renders the physical trend glyph for a delta chip.
 */
function BaseStatCardDeltaIcon({
  trend,
}: {
  readonly trend: BaseStatCardDeltaDirection
}): ReactNode {
  if (trend === 'up') {
    return <TrendingUp {...DELTA_ICON_PROPS} />
  }

  if (trend === 'down') {
    return <TrendingDown {...DELTA_ICON_PROPS} />
  }

  return <Minus {...DELTA_ICON_PROPS} />
}

/**
 * Displays a summary KPI inside a {@link BaseCard} shell (LifePlanner.html `.kpi` / `.delta`).
 * Sparkline samples in the HTML guide are not part of this component API.
 */
export function BaseStatCard({
  icon,
  title,
  value,
  caption,
  delta,
  variant = 'outlined',
  className,
}: BaseStatCardProps) {
  const hasMeta = resolveBaseStatCardHasMeta(delta, caption)

  return (
    <BaseCard
      variant={variant}
      padding="md"
      fullWidth
      className={joinClassNames('base-stat-card', className)}
    >
      <div className="base-stat-card__kpi">
        <div className="base-stat-card__label">
          <span className="base-stat-card__icon" aria-hidden="true">
            {icon}
          </span>
          <span className="base-stat-card__title">{title}</span>
        </div>

        <p className="base-stat-card__value">{value}</p>

        {hasMeta ? (
          <div className="base-stat-card__meta">
            {delta != null ? (
              <span className={resolveBaseStatCardDeltaClassName(delta.direction)}>
                <BaseStatCardDeltaIcon trend={resolveBaseStatCardDeltaTrend(delta)} />
                {delta.value}
              </span>
            ) : null}
            {caption != null && caption !== '' ? (
              <span className="base-stat-card__caption">{caption}</span>
            ) : null}
          </div>
        ) : null}
      </div>
    </BaseCard>
  )
}
