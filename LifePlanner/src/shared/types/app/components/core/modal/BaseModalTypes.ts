import type { CSSProperties, ReactNode } from 'react'

/**
 * Created at: 10/09/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseModal} floating dialog primitive.
 */

/** Named panel widths aligned with LifePlanner.html §modais (`420` / `560` / `760` px). */
export type BaseModalSize = 'sm' | 'md' | 'lg'

export type BaseModalProps = {
  readonly open: boolean
  readonly onClose: () => void
  readonly title: string
  /** Defaults to {@link BaseModalProps.title} when omitted. */
  readonly ariaLabel?: string
  readonly children: ReactNode
  readonly footer?: ReactNode
  /**
   * Optional leading header glyph (e.g. destructive confirm circle).
   * Additive; omitted when unset so existing call sites stay unchanged.
   */
  readonly headerIcon?: ReactNode
  /**
   * Named panel width. When omitted, keeps the legacy default width
   * (`min(100%, 42rem)`); when set, maps to sm/md/lg (~420 / 560 / 760 px).
   */
  readonly size?: BaseModalSize
  readonly className?: string
  readonly panelClassName?: string
  readonly panelStyle?: CSSProperties
  readonly closeOnBackdropClick?: boolean
}
