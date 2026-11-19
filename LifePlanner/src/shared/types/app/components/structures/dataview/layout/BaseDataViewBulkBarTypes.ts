import type { ReactNode } from 'react'

/**
 * Created at: 19/11/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Type definitions for the DataView selection bar and its actions.
 */

export type BaseDataViewBulkAction = {
  readonly id: string
  readonly label: string
  readonly icon?: ReactNode
  readonly danger?: boolean
  readonly disabled?: boolean
  readonly onSelect: () => void
}

export type BaseDataViewBulkBarProps = {
  readonly selectedCount: number
  readonly countLabel: string
  readonly actions: readonly BaseDataViewBulkAction[]
  readonly onClear: () => void
  readonly className?: string
}
