import type { ReactNode } from 'react'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseDrawer} side panel primitive.
 */

export type BaseDrawerSize = 'sm' | 'md'

export type BaseDrawerWidth = 'filter' | 'detail'

export type BaseDrawerSide = 'left' | 'right'

export type BaseDrawerProps = {
  readonly size?: BaseDrawerSize
  readonly side?: BaseDrawerSide
  readonly width?: BaseDrawerWidth
  readonly ariaLabel?: string
  readonly open: boolean
  readonly closeOnBackdropClick?: boolean
  readonly children: ReactNode
  readonly title: string
  readonly footer?: ReactNode
  readonly onClose: () => void
  readonly panelClassName?: string
  readonly className?: string
}
