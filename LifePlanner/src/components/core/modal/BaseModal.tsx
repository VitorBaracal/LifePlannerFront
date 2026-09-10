import { useEffect, useId } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { BaseIconButton } from '@/components/core/buttons/BaseIconButton'
import { BaseDivider } from '@/components/core/divider/BaseDivider'
import { joinClassNames } from '@/shared/utils/components/core/joinClassNames'
import type { BaseModalProps } from '@/shared/types/app/components/core/modal/BaseModalTypes'

/**
 * Created at: 10/09/2026
 * Author: Vitor Guimarães TI
 * Description: Accessible floating dialog primitive with backdrop, close control, and optional footer slot.
 */
export function BaseModal({
  open,
  onClose,
  title,
  ariaLabel,
  children,
  footer,
  className,
  panelClassName,
  panelStyle,
  closeOnBackdropClick = true,
}: BaseModalProps) {
  const titleId = useId()

  useEffect(() => {
    if (!open) {
      return
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose])

  if (!open) {
    return null
  }

  return createPortal(
    <div className={joinClassNames('base-modal', className)}>
      <button
        type="button"
        className="base-modal__backdrop"
        aria-label="Close dialog"
        onClick={closeOnBackdropClick ? onClose : undefined}
        tabIndex={-1}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-label={ariaLabel}
        className={joinClassNames('base-modal__panel', panelClassName)}
        style={panelStyle}
      >
        <div className="base-modal__header">
          <h2 id={titleId} className="base-modal__title">
            {title}
          </h2>
          <BaseIconButton
            className="base-modal__close"
            ariaLabel="Close"
            onClick={onClose}
          >
            <X size={18} strokeWidth={2} aria-hidden="true" />
          </BaseIconButton>
        </div>

        <BaseDivider className="base-modal__divider" />

        <div className="base-modal__body">{children}</div>

        {footer ? (
          <>
            <BaseDivider className="base-modal__divider" />
            <footer className="base-modal__footer">{footer}</footer>
          </>
        ) : null}
      </div>
    </div>,
    document.body,
  )
}
