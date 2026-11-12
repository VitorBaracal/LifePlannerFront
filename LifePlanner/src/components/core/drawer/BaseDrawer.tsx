import { useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { BaseIconButton } from '@/components/core/buttons/BaseIconButton'
import { BaseDivider } from '@/components/core/divider/BaseDivider'
import {
  getBaseDrawerFocusableElements,
  resolveBaseDrawerFocusTrapTarget,
  resolveBaseDrawerPanelClassNames,
  resolveBaseDrawerRootClassNames,
} from '@/shared/utils/components/core/drawer/baseDrawerHelpers'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import type { BaseDrawerProps } from '@/shared/types/app/components/core/drawer/BaseDrawerTypes'

export type {
  BaseDrawerProps,
  BaseDrawerSide,
  BaseDrawerSize,
  BaseDrawerWidth,
} from '@/shared/types/app/components/core/drawer/BaseDrawerTypes'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Accessible side drawer primitive with backdrop, size/width variants,
 * left/right placement, focus trap, Esc dismiss, and return-focus on close.
 */
export function BaseDrawer({
  size,
  side,
  width,
  ariaLabel,
  open,
  closeOnBackdropClick = true,
  children,
  title,
  footer,
  onClose,
  panelClassName,
  className,
}: BaseDrawerProps) {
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
    const focusable = panel ? getBaseDrawerFocusableElements(panel) : []
    const initialFocus = focusable[0] ?? panel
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

      const trapTarget = resolveBaseDrawerFocusTrapTarget(
        getBaseDrawerFocusableElements(panelRef.current),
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
    <div className={resolveBaseDrawerRootClassNames(side, className)}>
      <button
        type="button"
        className="base-drawer__backdrop"
        aria-label={dictionary(EnumAppDictionary.core.CLOSE_DRAWER)}
        onClick={closeOnBackdropClick ? onClose : undefined}
        tabIndex={-1}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-label={ariaLabel}
        className={resolveBaseDrawerPanelClassNames(
          size,
          width,
          side,
          panelClassName,
        )}
        tabIndex={-1}
      >
        <div className="base-drawer__header">
          <h2 id={titleId} className="base-drawer__title">
            {title}
          </h2>
          <BaseIconButton
            className="base-drawer__close"
            ariaLabel={dictionary(EnumAppDictionary.core.CLOSE)}
            onClick={onClose}
          >
            <X size={18} strokeWidth={2} aria-hidden="true" />
          </BaseIconButton>
        </div>

        <BaseDivider className="base-drawer__divider" />

        <div className="base-drawer__body">{children}</div>

        {footer ? (
          <>
            <BaseDivider className="base-drawer__divider" />
            <footer className="base-drawer__footer">{footer}</footer>
          </>
        ) : null}
      </div>
    </div>,
    document.body,
  )
}
