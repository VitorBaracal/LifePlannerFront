import type { ReactNode } from 'react'

/**
 * Created at: 10/09/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseDivider} rule primitive (horizontal, labeled, vertical).
 */

export type BaseDividerOrientation = 'horizontal' | 'vertical'

export type BaseDividerProps = {
  readonly orientation?: BaseDividerOrientation
  readonly label?: ReactNode
  readonly className?: string
}
