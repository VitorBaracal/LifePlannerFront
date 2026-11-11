import type { ReactNode } from 'react'
import type { BaseMenuEntry } from '@/shared/types/app/components/core/menu/BaseMenuTypes'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Props for the record-list structure ({@link BaseRecordList}). The feature owns the row body and the actions.
 */

export type BaseRecordListDensity = 'comfortable' | 'compact'

export type BaseRecordListRowContext<TRow> = {
  readonly row: TRow
  readonly rowId: string
}

export type BaseRecordListProps<TRow> = {
  readonly 'aria-label'?: string
  readonly density?: BaseRecordListDensity
  readonly loading?: boolean
  readonly data: readonly TRow[]
  readonly renderRow: (context: BaseRecordListRowContext<TRow>) => ReactNode
  readonly rowActions?: (context: BaseRecordListRowContext<TRow>) => readonly BaseMenuEntry[]
  readonly emptyMessage?: string
  readonly getRowId: (row: TRow) => string
  readonly onRowActivate?: (context: BaseRecordListRowContext<TRow>) => void
  readonly className?: string
}
