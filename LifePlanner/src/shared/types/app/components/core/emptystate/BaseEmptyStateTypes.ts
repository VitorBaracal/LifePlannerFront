import type { ReactNode } from 'react'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseEmptyState} empty / zero-data
 * illustration primitive (LifePlanner.html `.empty`).
 */

/**
 * Art-tile tone for {@link BaseEmptyState} (LifePlanner.html `.empty__art--*`).
 * Omit / `default` keeps the primary muted tile (plain `.empty__art`).
 * `error` is an alias of `danger` (HTML `.empty__art--danger`).
 */
export type BaseEmptyStateTone =
  | 'default'
  | 'neutral'
  | 'success'
  | 'warning'
  | 'danger'
  | 'error'

/** Canonical art tones after alias normalization (`error` → `danger`). */
export type BaseEmptyStateCanonicalTone =
  | 'default'
  | 'neutral'
  | 'success'
  | 'warning'
  | 'danger'

export type BaseEmptyStateProps = {
  /**
   * Decorative glyph inside the muted art tile (LifePlanner.html `.empty__art`).
   * Typically a Lucide icon (~24px / `ic--xl`).
   */
  readonly icon?: ReactNode
  /**
   * Heading that names what is missing (LifePlanner.html `.empty h3` / `h4`).
   * Strongly recommended for a usable empty state.
   */
  readonly title?: ReactNode
  /**
   * Supporting copy that explains the next step.
   * Prefer this or {@link BaseEmptyStateProps.children}; `children` wins when both are set.
   */
  readonly description?: ReactNode
  /**
   * Supporting copy (LifePlanner.html `.empty p`).
   * Takes precedence over {@link BaseEmptyStateProps.description}.
   */
  readonly children?: ReactNode
  /**
   * Optional CTA row under the description (LifePlanner.html `.empty .row`).
   * Caller passes one or more {@link BaseButton}s (usually secondary / primary).
   */
  readonly action?: ReactNode
  /**
   * Art-tile background / icon color. Defaults to `default` (primary muted).
   * Use `neutral` for search/filter miss, `warning` / `danger` for soft errors,
   * `success` for “all clear” empty moments.
   */
  readonly tone?: BaseEmptyStateTone
  readonly className?: string
}
