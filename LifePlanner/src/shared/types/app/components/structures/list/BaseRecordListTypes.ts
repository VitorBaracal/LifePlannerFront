import type { ReactNode } from 'react'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Props for the record-list structure ({@link BaseRecordList}).
 */

export type BaseRecordListDensity = 'comfortable' | 'compact'

export type BaseRecordListRenderArgs<TRow> = {
  readonly row: TRow
  readonly rowId: string
}

export type BaseRecordListProps<TRow> = {
  readonly data: readonly TRow[]
  readonly getRowId: (row: TRow) => string
  /** Screen-owned row. The structure does not know task or sprint. */
  readonly renderRow: (args: BaseRecordListRenderArgs<TRow>) => ReactNode
  readonly density?: BaseRecordListDensity
  /** When set, the whole row activates this single destination. */
  readonly onRowActivate?: (row: TRow) => void
  readonly loading?: boolean
  readonly emptyMessage?: string
  readonly className?: string
  readonly 'aria-label'?: string
}
