import type { ReactNode } from 'react'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseAlert} inline page/form alert primitive.
 */

/**
 * Visual / semantic tone for {@link BaseAlert}.
 * `danger` is an alias of `error` (LifePlanner.html `.alert--danger`).
 */
export type BaseAlertTone =
  | 'success'
  | 'info'
  | 'warning'
  | 'error'
  | 'danger'

/** Canonical tones after alias normalization (`danger` → `error`). */
export type BaseAlertCanonicalTone = 'success' | 'info' | 'warning' | 'error'

export type BaseAlertProps = {
  /**
   * Tone mapped to tinted border/background and ARIA role.
   * Defaults to `info` (LifePlanner.html default `.alert`).
   */
  readonly tone?: BaseAlertTone
  /**
   * Optional leading glyph (e.g. Lucide `Info`, `CheckCircle`, `AlertTriangle`, `AlertCircle`).
   * Decorative; wrap with `aria-hidden` when passing raw SVG/icons without a label.
   */
  readonly icon?: ReactNode
  /** Optional bold title line (LifePlanner.html `.alert__t`). */
  readonly title?: ReactNode
  /**
   * Description / body. Prefer this or {@link BaseAlertProps.children};
   * `children` wins when both are set.
   */
  readonly description?: ReactNode
  /**
   * Description / body content (LifePlanner.html `.alert__d`).
   * Takes precedence over {@link BaseAlertProps.description}.
   */
  readonly children?: ReactNode
  /**
   * Optional action row under the description (LifePlanner.html `.alert__acts`).
   * Typically one or more compact {@link BaseButton}s.
   */
  readonly action?: ReactNode
  /**
   * When set, renders a dismiss (×) control in the trailing column.
   * Omit to hide dismiss (LifePlanner.html non-dismissible alerts).
   */
  readonly onDismiss?: () => void
  /**
   * Accessible name for the dismiss control.
   * Defaults to `"Dismiss alert"`.
   */
  readonly dismissAriaLabel?: string
  readonly className?: string
}
