import { ArrowLeft, X } from 'lucide-react'
import type { ReactNode } from 'react'
import { joinClassNames } from '@/shared/utils/components/core/joinClassNames'

/**
 * Created at: 01/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Right-side panel for the data table shell (filters, groups, settings).
 */

export type BaseTableSideDrawerProps = {
  readonly isOpen: boolean
  readonly onClose: () => void
  readonly title?: string
  readonly showBack?: boolean
  readonly onBack?: () => void
  readonly children?: ReactNode
  readonly className?: string
}

/**
 * Slides in from the right edge of {@link BaseTableShell} to host panel content.
 */
export function BaseTableSideDrawer({
  isOpen,
  onClose,
  title = 'Customize Table',
  showBack = false,
  onBack,
  children,
  className,
}: BaseTableSideDrawerProps) {
  return (
    <aside
      className={joinClassNames(
        'base-table-side-drawer',
        isOpen && 'base-table-side-drawer--open',
        className,
      )}
      aria-hidden={!isOpen}
      aria-label={title}
    >
      <div className="base-table-side-drawer__header">
        <div className="base-table-side-drawer__header-start">
          {showBack ? (
            <button
              type="button"
              className="base-table-side-drawer__back"
              aria-label="Back to previous panel"
              onClick={onBack}
            >
              <ArrowLeft size={18} strokeWidth={2} aria-hidden="true" />
            </button>
          ) : null}
          <h2 className="base-table-side-drawer__title">{title}</h2>
        </div>
        <button
          type="button"
          className="base-table-side-drawer__close"
          aria-label="Close panel"
          onClick={onClose}
        >
          <X size={18} strokeWidth={2} aria-hidden="true" />
        </button>
      </div>

      <div className="base-table-side-drawer__body">{children}</div>
    </aside>
  )
}
