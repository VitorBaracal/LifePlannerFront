import type { ReactNode } from 'react'

/**
 * Created at: 10/09/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseDivider} rule primitive (horizontal, labeled, vertical).
 */

/**
 * Divider axis. Defaults to `horizontal` when omitted.
 */
export type BaseDividerOrientation = 'horizontal' | 'vertical'

export type BaseDividerProps = {
  readonly className?: string
  /**
   * Rule orientation. Vertical is a short inline separator (bulk bars, toolbars).
   * Defaults to `horizontal`.
   */
  readonly orientation?: BaseDividerOrientation
  /**
   * Optional centered label between rules (“or” style).
   * Ignored when `orientation` is `vertical`.
   */
  readonly label?: ReactNode
}
