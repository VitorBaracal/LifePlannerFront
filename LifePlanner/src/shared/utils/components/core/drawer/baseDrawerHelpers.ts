import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type {
  BaseDrawerSide,
  BaseDrawerSize,
  BaseDrawerWidth,
} from '@/shared/types/app/components/core/drawer/BaseDrawerTypes'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Pure size/side/class and focus-trap helpers for {@link BaseDrawer}.
 */

const BASE_DRAWER_SIZE_CLASS: Record<BaseDrawerSize, string> = {
  sm: 'base-drawer__panel--sm',
  md: 'base-drawer__panel--md',
}

const BASE_DRAWER_SIDE_CLASS: Record<BaseDrawerSide, string> = {
  left: 'base-drawer__panel--left',
  right: 'base-drawer__panel--right',
}

const WIDTH_TO_SIZE: Record<BaseDrawerWidth, BaseDrawerSize> = {
  filter: 'sm',
  detail: 'md',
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
 * Resolves the effective {@link BaseDrawerSize}.
 * `width` wins over `size` when both are set; defaults to `md` (detail ≈ 480px).
 */
export function resolveBaseDrawerSize(
  size: BaseDrawerSize | undefined,
  width: BaseDrawerWidth | undefined,
): BaseDrawerSize {
  if (width != null) {
    return WIDTH_TO_SIZE[width]
  }

  if (size != null) {
    return size
  }

  return 'md'
}

/**
 * Resolves the edge the panel slides from. Defaults to `right`.
 */
export function resolveBaseDrawerSide(
  side: BaseDrawerSide | undefined,
): BaseDrawerSide {
  return side ?? 'right'
}

/**
 * Builds the class list for the {@link BaseDrawer} panel.
 */
export function resolveBaseDrawerPanelClassNames(
  size: BaseDrawerSize | undefined,
  width: BaseDrawerWidth | undefined,
  side: BaseDrawerSide | undefined,
  panelClassName?: string,
): string {
  const resolvedSize = resolveBaseDrawerSize(size, width)
  const resolvedSide = resolveBaseDrawerSide(side)

  return joinClassNames(
    'base-drawer__panel',
    BASE_DRAWER_SIZE_CLASS[resolvedSize],
    BASE_DRAWER_SIDE_CLASS[resolvedSide],
    panelClassName,
  )
}

/**
 * Builds the root overlay class list (includes side modifier for backdrop layout).
 */
export function resolveBaseDrawerRootClassNames(
  side: BaseDrawerSide | undefined,
  className?: string,
): string {
  const resolvedSide = resolveBaseDrawerSide(side)

  return joinClassNames(
    'base-drawer',
    resolvedSide === 'left' ? 'base-drawer--left' : 'base-drawer--right',
    className,
  )
}

/**
 * Returns tabbable elements inside a drawer panel (APG dialog focus cycle).
 */
export function getBaseDrawerFocusableElements(
  container: HTMLElement,
): HTMLElement[] {
  return Array.from(
    container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
  ).filter((element) => element.getAttribute('aria-hidden') !== 'true')
}

/**
 * Resolves the next element that should receive focus when Tab cycles inside the drawer.
 * Returns `null` when the event should not be intercepted.
 */
export function resolveBaseDrawerFocusTrapTarget(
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
    if (
      activeElement === first ||
      !focusable.includes(activeElement as HTMLElement)
    ) {
      return last
    }

    return null
  }

  if (
    activeElement === last ||
    !focusable.includes(activeElement as HTMLElement)
  ) {
    return first
  }

  return null
}
