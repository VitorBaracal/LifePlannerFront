import type { ReactNode } from 'react'
import { BaseCard } from '@/components/core/cards/BaseCard'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Description: Dashboard panel (LifePlanner.html `.card.chart-card`). Title, subtitle, and actions on top, then a chart or a short list.
 */

export type DashboardPanelProps = {
  readonly 'aria-label'?: string
  readonly title: string
  readonly subtitle?: string
  readonly actions?: ReactNode
  readonly children: ReactNode
  readonly className?: string
}

export function DashboardPanel({
  'aria-label': ariaLabel,
  title,
  subtitle,
  actions,
  children,
  className,
}: DashboardPanelProps) {
  return (
    <BaseCard
      variant="outlined"
      padding="md"
      fullWidth
      as="article"
      aria-label={ariaLabel ?? title}
      className={joinClassNames('dashboard-panel', className)}
    >
      <header className="dashboard-panel__head">
        <div className="dashboard-panel__heading">
          <h2 className="dashboard-panel__title">{title}</h2>
          {subtitle ? <p className="dashboard-panel__subtitle">{subtitle}</p> : null}
        </div>
        {actions != null ? <div className="dashboard-panel__actions">{actions}</div> : null}
      </header>
      <div className="dashboard-panel__body">{children}</div>
    </BaseCard>
  )
}
