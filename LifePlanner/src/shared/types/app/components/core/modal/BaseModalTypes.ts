import type { CSSProperties, ReactNode } from 'react'

/**
 * Created at: 10/09/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseModal} floating dialog primitive.
 */

export type BaseModalProps = {
  readonly open: boolean
  readonly onClose: () => void
  readonly title: string
  /** Defaults to {@link BaseModalProps.title} when omitted. */
  readonly ariaLabel?: string
  readonly children: ReactNode
  readonly footer?: ReactNode
  readonly className?: string
  readonly panelClassName?: string
  readonly panelStyle?: CSSProperties
  readonly closeOnBackdropClick?: boolean
}
