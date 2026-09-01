import type { ReactNode } from 'react'

/**
 * Created at: 01/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Type definitions for the data table header and toolbar.
 */

export type BaseTableHeaderSearchProps = {
  readonly value: string
  readonly onChange: (value: string) => void
  readonly placeholder?: string
}

export type BaseTableHeaderProps = {
  readonly title: ReactNode
  readonly search?: BaseTableHeaderSearchProps
  readonly primaryActionLabel?: string
  readonly onPrimaryActionClick?: () => void
  readonly className?: string
}

export type BaseTableHeaderToolbarProps = {
  readonly search?: BaseTableHeaderSearchProps
  readonly primaryActionLabel?: string
  readonly onPrimaryActionClick?: () => void
  readonly className?: string
}
