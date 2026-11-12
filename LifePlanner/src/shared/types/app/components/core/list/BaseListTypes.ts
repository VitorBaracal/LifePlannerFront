import type { ReactNode } from 'react'

/**
 * Created at: 07/09/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for core list layout primitives.
 */

export type BaseListProps = {
  readonly 'aria-label'?: string
  readonly children: ReactNode
  readonly className?: string
}
