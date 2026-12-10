import type { BaseTooltipPlacement } from '@/shared/types/app/components/core/tooltip/BaseTooltipTypes'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Pure delay and placement helpers for {@link BaseTooltip}.
 */

/** Hover show delay from LifePlanner.html Tip (NN/g Tooltip Guidelines). */
export const BASE_TOOLTIP_HOVER_DELAY_MS = 400

/** Focus show delay — HTML `focusin` shows immediately. */
export const BASE_TOOLTIP_FOCUS_DELAY_MS = 0

const TIP_GAP_BLOCK_PX = 8
const TIP_GAP_INLINE_PX = 10
const VIEWPORT_PADDING_PX = 6
const CURSOR_OFFSET_PX = 12

export type BaseTooltipShowIntent = 'hover' | 'focus'

export type BaseTooltipViewportSize = {
  readonly width: number
  readonly height: number
}

export type BaseTooltipPosition = {
  readonly top: number
  readonly left: number
  /** Placement after optional flip (e.g. top → bottom when clipped). */
  readonly resolvedPlacement: BaseTooltipPlacement
}

export type ResolveBaseTooltipShowDelayOptions = {
  readonly intent: BaseTooltipShowIntent
  readonly prefersReducedMotion: boolean
  readonly delayMs?: number
  readonly focusDelayMs?: number
}

/**
 * Resolves the show delay for hover vs focus.
 * Reduced motion forces an immediate show (no intentional wait).
 */
export function resolveBaseTooltipShowDelay({
  intent,
  prefersReducedMotion,
  delayMs = BASE_TOOLTIP_HOVER_DELAY_MS,
  focusDelayMs = BASE_TOOLTIP_FOCUS_DELAY_MS,
}: ResolveBaseTooltipShowDelayOptions): number {
  if (prefersReducedMotion) {
    return 0
  }

  if (intent === 'focus') {
    return Math.max(0, focusDelayMs)
  }

  return Math.max(0, delayMs)
}

/**
 * Returns whether tip content is meaningful enough to show.
 */
export function hasBaseTooltipContent(content: unknown): boolean {
  if (content == null || content === false) {
    return false
  }

  if (typeof content === 'string') {
    return content.trim().length > 0
  }

  return true
}

/**
 * Maps logical `start` / `end` placements to physical sides for the given direction.
 */
export function resolveBaseTooltipPhysicalPlacement(
  placement: BaseTooltipPlacement,
  direction: 'ltr' | 'rtl' = 'ltr',
): 'top' | 'bottom' | 'left' | 'right' {
  if (placement === 'top' || placement === 'bottom') {
    return placement
  }

  if (placement === 'start') {
    return direction === 'rtl' ? 'right' : 'left'
  }

  return direction === 'rtl' ? 'left' : 'right'
}

export type ResolveBaseTooltipPositionOptions = {
  readonly triggerRect: DOMRectReadOnly
  readonly tipWidth: number
  readonly tipHeight: number
  readonly placement: BaseTooltipPlacement
  readonly viewport: BaseTooltipViewportSize
  readonly direction?: 'ltr' | 'rtl'
}

/**
 * Resolves fixed viewport coordinates for a portaled tip (LifePlanner.html Tip.place).
 * Flips `top` ↔ `bottom` when the preferred side would leave the viewport.
 */
export function resolveBaseTooltipPosition({
  triggerRect,
  tipWidth,
  tipHeight,
  placement,
  viewport,
  direction = 'ltr',
}: ResolveBaseTooltipPositionOptions): BaseTooltipPosition {
  const physical = resolveBaseTooltipPhysicalPlacement(placement, direction)
  let resolvedPhysical = physical

  let top: number
  let left: number

  if (physical === 'left' || physical === 'right') {
    top = triggerRect.top + triggerRect.height / 2 - tipHeight / 2
    left =
      physical === 'right'
        ? triggerRect.right + TIP_GAP_INLINE_PX
        : triggerRect.left - tipWidth - TIP_GAP_INLINE_PX
  } else if (physical === 'bottom') {
    left = triggerRect.left + triggerRect.width / 2 - tipWidth / 2
    top = triggerRect.bottom + TIP_GAP_BLOCK_PX
  } else {
    left = triggerRect.left + triggerRect.width / 2 - tipWidth / 2
    top = triggerRect.top - tipHeight - TIP_GAP_BLOCK_PX

    if (top < VIEWPORT_PADDING_PX) {
      top = triggerRect.bottom + TIP_GAP_BLOCK_PX
      resolvedPhysical = 'bottom'
    }
  }

  const maxLeft = Math.max(
    VIEWPORT_PADDING_PX,
    viewport.width - tipWidth - VIEWPORT_PADDING_PX,
  )
  const maxTop = Math.max(
    VIEWPORT_PADDING_PX,
    viewport.height - tipHeight - VIEWPORT_PADDING_PX,
  )

  left = clamp(left, VIEWPORT_PADDING_PX, maxLeft)
  top = clamp(top, VIEWPORT_PADDING_PX, maxTop)

  return {
    top,
    left,
    resolvedPlacement: toLogicalPlacement(resolvedPhysical, direction),
  }
}

export type ResolveBaseTooltipCursorPositionOptions = {
  readonly clientX: number
  readonly clientY: number
  readonly tipWidth: number
  readonly tipHeight: number
  readonly viewport: BaseTooltipViewportSize
}

/**
 * Places the tip near the pointer (offset below-right) and clamps to the viewport.
 */
export function resolveBaseTooltipCursorPosition({
  clientX,
  clientY,
  tipWidth,
  tipHeight,
  viewport,
}: ResolveBaseTooltipCursorPositionOptions): BaseTooltipPosition {
  let left = clientX + CURSOR_OFFSET_PX
  let top = clientY + CURSOR_OFFSET_PX

  const maxLeft = Math.max(
    VIEWPORT_PADDING_PX,
    viewport.width - tipWidth - VIEWPORT_PADDING_PX,
  )
  const maxTop = Math.max(
    VIEWPORT_PADDING_PX,
    viewport.height - tipHeight - VIEWPORT_PADDING_PX,
  )

  left = clamp(left, VIEWPORT_PADDING_PX, maxLeft)
  top = clamp(top, VIEWPORT_PADDING_PX, maxTop)

  return {
    top,
    left,
    resolvedPlacement: 'bottom',
  }
}

/**
 * Merges an existing `aria-describedby` token list with the tip id when open.
 */
export function resolveBaseTooltipDescribedBy(
  existingDescribedBy: string | undefined,
  tipId: string,
  open: boolean,
): string | undefined {
  if (!open) {
    return existingDescribedBy
  }

  if (existingDescribedBy == null || existingDescribedBy.trim() === '') {
    return tipId
  }

  const tokens = existingDescribedBy.trim().split(/\s+/)

  if (tokens.includes(tipId)) {
    return existingDescribedBy
  }

  return `${existingDescribedBy} ${tipId}`
}

function toLogicalPlacement(
  physical: 'top' | 'bottom' | 'left' | 'right',
  direction: 'ltr' | 'rtl',
): BaseTooltipPlacement {
  if (physical === 'top' || physical === 'bottom') {
    return physical
  }

  if (physical === 'left') {
    return direction === 'rtl' ? 'end' : 'start'
  }

  return direction === 'rtl' ? 'start' : 'end'
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}
