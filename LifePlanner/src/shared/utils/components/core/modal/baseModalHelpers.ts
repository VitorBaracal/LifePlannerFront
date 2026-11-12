import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { BaseModalSize } from '@/shared/types/app/components/core/modal/BaseModalTypes'

/**
 * Created at: 03/11/2026
 * Author: Vitor Guimarães TI
 * Description: Pure size/class and focus-trap helpers for {@link BaseModal}.
 */

const BASE_MODAL_SIZE_CLASS: Record<BaseModalSize, string> = {
  sm: 'base-modal__panel--sm',
  md: 'base-modal__panel--md',
  lg: 'base-modal__panel--lg',
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',')

/**
 * Resolves the CSS size modifier for a {@link BaseModal} panel.
 * Omitted size keeps the legacy default panel width (no modifier class).
 */
export function resolveBaseModalSizeClass(
  size: BaseModalSize | undefined,
): string | undefined {
  if (size == null) {
    return undefined
  }

  return BASE_MODAL_SIZE_CLASS[size]
}

/**
 * Builds the class list for the {@link BaseModal} dialog panel.
 */
export function resolveBaseModalPanelClassNames(
  size: BaseModalSize | undefined,
  panelClassName?: string,
): string {
  return joinClassNames(
    'base-modal__panel',
    resolveBaseModalSizeClass(size),
    panelClassName,
  )
}

/**
 * First focus inside an open dialog. A control marked `data-modal-initial-focus` wins.
 * Otherwise the first tabbable control, then the panel.
 */
export function resolveBaseModalInitialFocus(
  panel: HTMLElement,
  focusable: readonly HTMLElement[],
): HTMLElement {
  const marked = focusable.find((element) => element.hasAttribute('data-modal-initial-focus'))
  return marked ?? focusable[0] ?? panel
}

/**
 * Returns tabbable elements inside a dialog container (APG dialog focus cycle).
 */
export function getBaseModalFocusableElements(
  container: HTMLElement,
): HTMLElement[] {
  return Array.from(
    container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
  ).filter((element) => element.getAttribute('aria-hidden') !== 'true')
}

/**
 * Resolves the next element that should receive focus when Tab cycles inside the dialog.
 * Returns `null` when the event should not be intercepted.
 */
export function resolveBaseModalFocusTrapTarget(
  focusable: readonly HTMLElement[],
  activeElement: Element | null,
  shiftKey: boolean,
): HTMLElement | null {
  if (focusable.length === 0) {
    return null
  }

  const first = focusable[0]
  const last = focusable[focusable.length - 1]

  if (shiftKey) {
    if (activeElement === first || !focusable.includes(activeElement as HTMLElement)) {
      return last
    }

    return null
  }

  if (activeElement === last || !focusable.includes(activeElement as HTMLElement)) {
    return first
  }

  return null
}
