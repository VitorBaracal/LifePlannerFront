import type { CSSProperties, ReactNode } from 'react'

/**
 * Created at: 10/09/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseModal} floating dialog primitive.
 */

export type BaseModalSize = 'sm' | 'md' | 'lg'

export type BaseModalProps = {
  readonly size?: BaseModalSize
  readonly ariaLabel?: string
  readonly open: boolean
  readonly closeOnBackdropClick?: boolean
  readonly children: ReactNode
  readonly title: string
  readonly headerIcon?: ReactNode
  readonly footer?: ReactNode
  readonly onClose: () => void
  readonly panelStyle?: CSSProperties
  readonly panelClassName?: string
  readonly className?: string
}
