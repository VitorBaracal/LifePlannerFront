/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseSkeleton} loading placeholder
 * primitive (LifePlanner.html `.skel`).
 */

/**
 * Shape variants for {@link BaseSkeleton}.
 * - `rectangular` — default rounded block (LifePlanner.html plain `.skel`)
 * - `text` — full-width text line (~12px height)
 * - `circular` — avatar / icon disc (`border-radius: 50%`)
 */
export type BaseSkeletonVariant = 'text' | 'circular' | 'rectangular'

export type BaseSkeletonProps = {
  /**
   * Explicit width. Numbers are treated as CSS pixels.
   * Defaults depend on {@link BaseSkeletonProps.variant}
   * (`text` / `rectangular` → `100%`; `circular` → `20px`).
   */
  readonly width?: string | number
  /**
   * Explicit height. Numbers are treated as CSS pixels.
   * Defaults depend on {@link BaseSkeletonProps.variant}
   * (`text` → `12px`; `circular` → matches width / `20px`;
   * `rectangular` → `min-height: 12px`).
   */
  readonly height?: string | number
  /**
   * Placeholder shape. Defaults to `rectangular` (rounded block).
   */
  readonly variant?: BaseSkeletonVariant
  readonly className?: string
  /**
   * Overrides the variant border radius. Numbers are treated as CSS pixels.
   * Ignored visually for `circular` unless you need a non-disc shape.
   */
  readonly borderRadius?: string | number
  /**
   * When set, the skeleton is announced as a status region (not decorative).
   * Use for a standalone loading block; omit when nesting inside a parent
   * that already exposes loading state (`aria-busy` / status text).
   */
  readonly ariaLabel?: string
}
