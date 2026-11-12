import { useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { BaseIconButton } from '@/components/core/buttons/BaseIconButton'
import { BaseDivider } from '@/components/core/divider/BaseDivider'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import {
  getBaseModalFocusableElements,
  resolveBaseModalFocusTrapTarget,
  resolveBaseModalInitialFocus,
  resolveBaseModalPanelClassNames,
} from '@/shared/utils/components/core/modal/baseModalHelpers'
import type { BaseModalProps } from '@/shared/types/app/components/core/modal/BaseModalTypes'

/**
 * Created at: 10/09/2026
 * Author: Vitor Guimarães TI
 * Description: Accessible floating dialog primitive with backdrop, size variants,
 * optional header icon, focus trap, Esc dismiss, and return-focus on close.
 */
export function BaseModal({
  size,
  ariaLabel,
  open,
  closeOnBackdropClick = true,
  children,
  title,
  headerIcon,
  footer,
  onClose,
  panelStyle,
  panelClassName,
  className,
}: BaseModalProps) {
  const dictionary = useAppDictionary()
  const titleId = useId()
  const panelRef = useRef<HTMLDivElement>(null)
  const previouslyFocusedRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!open) {
      return
    }

    previouslyFocusedRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const panel = panelRef.current
    const focusable = panel ? getBaseModalFocusableElements(panel) : []
    const initialFocus = panel ? resolveBaseModalInitialFocus(panel, focusable) : undefined
    initialFocus?.focus()

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.stopPropagation()
        onClose()
        return
      }

      if (event.key !== 'Tab' || !panelRef.current) {
        return
      }

      const trapTarget = resolveBaseModalFocusTrapTarget(
        getBaseModalFocusableElements(panelRef.current),
        document.activeElement,
        event.shiftKey,
      )

      if (trapTarget == null) {
        return
      }

      event.preventDefault()
      trapTarget.focus()
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
      previouslyFocusedRef.current?.focus()
      previouslyFocusedRef.current = null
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
        aria-label={dictionary(EnumAppDictionary.core.CLOSE_DIALOG)}
        onClick={closeOnBackdropClick ? onClose : undefined}
        tabIndex={-1}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-label={ariaLabel}
        className={resolveBaseModalPanelClassNames(size, panelClassName)}
        style={panelStyle}
        tabIndex={-1}
      >
        <div className="base-modal__header">
          {headerIcon ? (
            <span className="base-modal__header-icon" aria-hidden="true">
              {headerIcon}
            </span>
          ) : null}
          <h2 id={titleId} className="base-modal__title">
            {title}
          </h2>
          <BaseIconButton
            className="base-modal__close"
            ariaLabel={dictionary(EnumAppDictionary.core.CLOSE)}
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
