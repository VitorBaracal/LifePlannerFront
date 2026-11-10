import type { CSSProperties, ReactNode } from 'react'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseTag} free-form user label primitive.
 */

export type BaseTagSize = 'sm' | 'md'

export type BaseTagProps = {
  readonly size?: BaseTagSize
  readonly color?: string
  readonly removeAriaLabel?: string
  readonly children?: ReactNode
  readonly onRemove?: () => void
  readonly style?: CSSProperties
  readonly className?: string
}
