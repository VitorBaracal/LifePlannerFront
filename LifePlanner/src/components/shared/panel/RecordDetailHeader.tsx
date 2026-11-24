import type { ReactNode } from 'react'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 22/11/2026
 * Author: Vitor Guimarães TI
 * Description: Record page header. Breadcrumbs, a title with optional leading control and meta, and the page actions.
 */

export type RecordDetailHeaderProps = {
  readonly title: ReactNode
  readonly leading?: ReactNode
  readonly meta?: ReactNode
  readonly actions?: ReactNode
  readonly breadcrumbs?: ReactNode
  readonly titleClassName?: string
  readonly className?: string
}

export function RecordDetailHeader({
  title,
  leading,
  meta,
  actions,
  breadcrumbs,
  titleClassName,
  className,
}: RecordDetailHeaderProps) {
  return (
    <header className={joinClassNames('record-detail-header', className)}>
      {breadcrumbs}
      <div className="record-detail-header__main">
        <div className="record-detail-header__heading">
          {leading}
          <div className="record-detail-header__titles">
            {typeof title === 'string' ? (
              <h1 className={joinClassNames('record-detail-header__title', titleClassName)}>{title}</h1>
            ) : (
              title
            )}
            {meta}
          </div>
        </div>
        {actions != null ? <div className="record-detail-header__actions">{actions}</div> : null}
      </div>
    </header>
  )
}
