import { BaseCard } from '@/components/core/cards/BaseCard'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { BaseStatCardProps } from '@/shared/types/app/components/core/cards/BaseStatCardTypes'

/**
 * Created at: 29/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: KPI metric card with icon, title, primary value, and caption on {@link BaseCard}.
 */

/**
 * Displays a summary metric inside a card shell for dashboards and list page headers.
 */
export function BaseStatCard({
  icon,
  title,
  value,
  caption,
  variant = 'outlined',
  className,
}: BaseStatCardProps) {
  return (
    <BaseCard
      variant={variant}
      padding="md"
      fullWidth
      className={joinClassNames('base-stat-card', className)}
    >
      <div className="base-stat-card__icon" aria-hidden="true">
        {icon}
      </div>
      <p className="base-stat-card__title">{title}</p>
      <p className="base-stat-card__value">{value}</p>
      <p className="base-stat-card__caption">{caption}</p>
    </BaseCard>
  )
}
