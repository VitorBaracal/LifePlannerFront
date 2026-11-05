import type { ReactNode } from 'react'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseProgress} horizontal progress
 * bar primitive (LifePlanner.html `.progress` / `.progress-row`).
 */

/**
 * Fill tone for {@link BaseProgress} (LifePlanner.html `.progress--*`).
 * `default` and `primary` both map to the primary / module-accent fill
 * (plain `.progress`). Semantic tones do not follow the module accent.
 */
export type BaseProgressTone =
  | 'default'
  | 'primary'
  | 'success'
  | 'warning'
  | 'danger'

/** Canonical tones after alias normalization (`default` / `primary` → `primary`). */
export type BaseProgressCanonicalTone =
  | 'primary'
  | 'success'
  | 'warning'
  | 'danger'

/**
 * Track height. `md` matches LifePlanner.html default `.progress` (6px).
 * `lg` matches `.progress--lg` (8px).
 */
export type BaseProgressSize = 'md' | 'lg'

export type BaseProgressProps = {
  /**
   * Current progress value. Prefer the `0–100` scale with
   * {@link BaseProgressProps.max} defaulting to `100`.
   * Omit (or set {@link BaseProgressProps.indeterminate}) for an animated
   * indeterminate bar (LifePlanner.html `.progress--indet`).
   */
  readonly value?: number
  /**
   * Maximum for {@link BaseProgressProps.value}. Defaults to `100`.
   * Fill width is `clamp(0, value / max, 1)` as a percentage of the track.
   */
  readonly max?: number
  /**
   * Forces indeterminate mode even when {@link BaseProgressProps.value} is set.
   * Also used when `value` is omitted.
   */
  readonly indeterminate?: boolean
  /**
   * Fill color. Defaults to `default` / primary (module accent when set).
   */
  readonly tone?: BaseProgressTone
  /**
   * Track height. Defaults to `md` (6px).
   */
  readonly size?: BaseProgressSize
  /**
   * Leading header label (LifePlanner.html `.progress-row__h` first span).
   * When set with or without {@link BaseProgressProps.valueLabel}, wraps the
   * bar in a `.progress-row` stack.
   */
  readonly label?: ReactNode
  /**
   * Trailing header value text (LifePlanner.html `.progress-row__h` last span),
   * e.g. `"62%"` or `"5 de 8"`.
   */
  readonly valueLabel?: ReactNode
  /**
   * Accessible name for the progressbar. Prefer a short status phrase
   * (e.g. `"Sprint progress"`). Defaults to a trimmed string `label` when
   * that is a non-empty string.
   */
  readonly ariaLabel?: string
  readonly className?: string
}
