import { ArrowLeft, X } from 'lucide-react'
import type { ReactNode } from 'react'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 18/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Right-side panel for BaseDataView (filters, groups, settings).
 */

export type BaseDataViewSideDrawerProps = {
  readonly isOpen: boolean
  readonly onClose: () => void
  readonly title?: string
  readonly showBack?: boolean
  readonly onBack?: () => void
  readonly children?: ReactNode
  readonly className?: string
}

/**
 * Slides in from the right edge of {@link BaseDataView} to host panel content.
 */
export function BaseDataViewSideDrawer({
  isOpen,
  onClose,
  title = 'Customize view',
  showBack = false,
  onBack,
  children,
  className,
}: BaseDataViewSideDrawerProps) {
  return (
    <aside
      className={joinClassNames(
        'base-data-view-side-drawer',
        isOpen && 'base-data-view-side-drawer--open',
        className,
      )}
      aria-hidden={!isOpen}
      aria-label={title}
    >
      <div className="base-data-view-side-drawer__header">
        <div className="base-data-view-side-drawer__header-start">
          {showBack ? (
            <button
              type="button"
              className="base-data-view-side-drawer__back"
              aria-label="Back to previous panel"
              onClick={onBack}
            >
              <ArrowLeft size={18} strokeWidth={2} aria-hidden="true" />
            </button>
          ) : null}
          <h2 className="base-data-view-side-drawer__title">{title}</h2>
        </div>
        <button
          type="button"
          className="base-data-view-side-drawer__close"
          aria-label="Close panel"
          onClick={onClose}
        >
          <X size={18} strokeWidth={2} aria-hidden="true" />
        </button>
      </div>

      <div className="base-data-view-side-drawer__body">{children}</div>
    </aside>
  )
}
