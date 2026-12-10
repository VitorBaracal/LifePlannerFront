import type { ReactNode } from 'react'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseTooltip} hover/focus tip primitive.
 */

export type BaseTooltipPlacement = 'top' | 'bottom' | 'start' | 'end'

export type BaseTooltipProps = {
  readonly placement?: BaseTooltipPlacement
  /** When true, the tip tracks the pointer instead of anchoring to the trigger. */
  readonly followCursor?: boolean
  readonly delayMs?: number
  readonly focusDelayMs?: number
  readonly disabled?: boolean
  readonly children: ReactNode
  readonly content: ReactNode
  readonly tipClassName?: string
  readonly className?: string
}
