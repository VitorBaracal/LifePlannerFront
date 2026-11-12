import { ArrowLeft, X } from 'lucide-react'
import type { ReactNode } from 'react'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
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
  title,
  showBack = false,
  onBack,
  children,
  className,
}: BaseDataViewSideDrawerProps) {
  const dictionary = useAppDictionary()
  const resolvedTitle = title ?? dictionary(EnumAppDictionary.structures.DATAVIEW_CUSTOMIZE)

  return (
    <aside
      className={joinClassNames(
        'base-data-view-side-drawer',
        isOpen && 'base-data-view-side-drawer--open',
        className,
      )}
      aria-hidden={!isOpen}
      aria-label={resolvedTitle}
    >
      <div className="base-data-view-side-drawer__header">
        <div className="base-data-view-side-drawer__header-start">
          {showBack ? (
            <button
              type="button"
              className="base-data-view-side-drawer__back"
              aria-label={dictionary(EnumAppDictionary.structures.DATAVIEW_BACK)}
              onClick={onBack}
            >
              <ArrowLeft size={18} strokeWidth={2} aria-hidden="true" />
            </button>
          ) : null}
          <h2 className="base-data-view-side-drawer__title">{resolvedTitle}</h2>
        </div>
        <button
          type="button"
          className="base-data-view-side-drawer__close"
          aria-label={dictionary(EnumAppDictionary.structures.DATAVIEW_CLOSE_PANEL)}
          onClick={onClose}
        >
          <X size={18} strokeWidth={2} aria-hidden="true" />
        </button>
      </div>

      <div className="base-data-view-side-drawer__body">{children}</div>
    </aside>
  )
}
