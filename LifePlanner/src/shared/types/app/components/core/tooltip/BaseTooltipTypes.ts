import type { ReactNode } from 'react'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseTooltip} hover/focus tip primitive.
 */

/**
 * Preferred tip placement relative to the trigger.
 * `start` / `end` follow writing direction (LTR: left / right).
 */
export type BaseTooltipPlacement = 'top' | 'bottom' | 'start' | 'end'

export type BaseTooltipProps = {
  /**
   * Short complementary tip body (string or rich node).
   * Empty / whitespace-only string content keeps the tip closed.
   */
  readonly content: ReactNode
  /** Trigger element(s) wrapped by the tooltip. Prefer a single focusable child. */
  readonly children: ReactNode
  /** Preferred placement. Defaults to `top` (HTML default). */
  readonly placement?: BaseTooltipPlacement
  /**
   * Hover show delay in ms. Defaults to `400` (NN/g / LifePlanner.html).
   * Ignored when `prefers-reduced-motion: reduce` (delay becomes `0`).
   */
  readonly delayMs?: number
  /**
   * Focus show delay in ms. Defaults to `0` (immediate, matching HTML `focusin`).
   * Ignored when `prefers-reduced-motion: reduce`.
   */
  readonly focusDelayMs?: number
  /** When true, hover/focus never open the tip. */
  readonly disabled?: boolean
  /** Extra class on the trigger wrapper. */
  readonly className?: string
  /** Extra class on the portaled tip surface. */
  readonly tipClassName?: string
}
