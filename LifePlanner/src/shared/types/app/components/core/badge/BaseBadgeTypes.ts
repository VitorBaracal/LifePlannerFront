import type { ReactNode } from 'react'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseBadge} compact label primitive.
 */

/**
 * Visual tone for {@link BaseBadge} (LifePlanner.html `.badge` / `.badge--*`).
 * `error` is an alias of `danger` (HTML `.badge--danger`).
 * `neutral` matches the default `.badge` (also written as `.badge--neutral` in demos).
 */
export type BaseBadgeVariant =
  | 'neutral'
  | 'primary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'error'
  | 'info'
  | 'outline'

/** Canonical variants after alias normalization (`error` → `danger`). */
export type BaseBadgeCanonicalVariant =
  | 'neutral'
  | 'primary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | 'outline'

/**
 * Compact control sizes. `md` matches LifePlanner.html default `.badge` (22px).
 * `sm` is a denser label (18px).
 */
export type BaseBadgeSize = 'sm' | 'md'

export type BaseBadgeProps = {
  /**
   * Tone / outline style. Defaults to `neutral` (LifePlanner.html plain `.badge`).
   */
  readonly variant?: BaseBadgeVariant
  /**
   * Control height / type scale. Defaults to `md`.
   * Ignored visually when {@link BaseBadgeProps.dot} is true (fixed indicator size).
   */
  readonly size?: BaseBadgeSize
  /**
   * Numeric / pill count style (LifePlanner.html `.badge--count`).
   * Uses full radius and tabular nums; combine with a tone variant as needed.
   */
  readonly count?: boolean
  /**
   * Status-style indicator with no label (additive). Hides children/icon content.
   */
  readonly dot?: boolean
  /**
   * Optional leading glyph (e.g. Lucide `CheckCircle`, `AlertTriangle`).
   * Decorative; wrap with `aria-hidden` when passing raw SVG/icons without a label.
   * Omitted when {@link BaseBadgeProps.dot} is true.
   */
  readonly icon?: ReactNode
  /**
   * Short non-interactive label text (LifePlanner.html badge content).
   * Omitted when {@link BaseBadgeProps.dot} is true.
   */
  readonly children?: ReactNode
  readonly className?: string
}
