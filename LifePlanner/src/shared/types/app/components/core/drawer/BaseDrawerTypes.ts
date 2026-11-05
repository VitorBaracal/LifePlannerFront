import type { ReactNode } from 'react'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseDrawer} side panel primitive.
 */

/** Named panel widths: `sm` ≈ filter (380px), `md` ≈ detail (480px). */
export type BaseDrawerSize = 'sm' | 'md'

/**
 * Semantic width aliases for {@link BaseDrawerSize}.
 * `filter` ≈ 380px, `detail` ≈ 480px.
 */
export type BaseDrawerWidth = 'filter' | 'detail'

/** Edge the panel slides from. Defaults to `right`. */
export type BaseDrawerSide = 'left' | 'right'

export type BaseDrawerProps = {
  readonly open: boolean
  readonly onClose: () => void
  readonly title: string
  /** Defaults to {@link BaseDrawerProps.title} when omitted. */
  readonly ariaLabel?: string
  readonly children: ReactNode
  readonly footer?: ReactNode
  /** Edge the panel anchors to. Defaults to `right`. */
  readonly side?: BaseDrawerSide
  /**
   * Named panel width. `sm` ≈ 380px (filter), `md` ≈ 480px (detail).
   * Defaults to `md` when both `size` and `width` are omitted.
   * Ignored when {@link BaseDrawerProps.width} is set.
   */
  readonly size?: BaseDrawerSize
  /**
   * Semantic width alias. `filter` ≈ 380px, `detail` ≈ 480px.
   * Takes precedence over {@link BaseDrawerProps.size} when both are set.
   */
  readonly width?: BaseDrawerWidth
  readonly className?: string
  readonly panelClassName?: string
  /** When true (default), clicking the backdrop calls {@link BaseDrawerProps.onClose}. */
  readonly closeOnBackdropClick?: boolean
}
