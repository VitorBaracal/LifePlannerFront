import { Fragment } from 'react'
import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 22/11/2026
 * Author: Vitor Guimarães TI
 * Description: Breadcrumb trail for a record page. An item with a path is a link. The last item is the current page.
 */

export type RecordBreadcrumbItem = {
  readonly id: string
  readonly label: string
  readonly to?: string
}

export type RecordBreadcrumbsProps = {
  readonly 'aria-label': string
  readonly items: readonly RecordBreadcrumbItem[]
  readonly className?: string
}

export function RecordBreadcrumbs({ 'aria-label': ariaLabel, items, className }: RecordBreadcrumbsProps) {
  if (items.length === 0) {
    return null
  }

  return (
    <nav className={joinClassNames('record-breadcrumbs', className)} aria-label={ariaLabel}>
      {items.map((item, index) => (
        <Fragment key={item.id}>
          {index > 0 ? <ChevronRight size={14} strokeWidth={2} aria-hidden="true" /> : null}
          {item.to ? (
            <Link to={item.to}>{item.label}</Link>
          ) : (
            <span aria-current="page">{item.label}</span>
          )}
        </Fragment>
      ))}
    </nav>
  )
}
