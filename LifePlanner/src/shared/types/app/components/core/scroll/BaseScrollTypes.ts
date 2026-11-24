import type { ReactNode } from 'react'

/**
 * Created at: 23/11/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseScroll} region. The thumb follows the module accent.
 */

export type BaseScrollOrientation = 'vertical' | 'horizontal' | 'both'

export type BaseScrollProps = {
  readonly orientation?: BaseScrollOrientation
  readonly children?: ReactNode
  readonly className?: string
}
