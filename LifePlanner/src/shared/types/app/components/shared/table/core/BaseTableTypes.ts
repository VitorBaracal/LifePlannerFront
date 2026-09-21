import type { ReactNode } from 'react'

/**
 * Created at: 31/08/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Core type definitions for the data table grid and column registry helpers.
 */

/** Logical column alignment used by {@link BaseTable}. Defaults to `start` (left in LTR). */
export type BaseTableAlign = 'start' | 'center' | 'end'

/** Column alignment input accepted by registries and column definitions. */
export type BaseTableColumnAlignInput = BaseTableAlign | 'left' | 'right'

export type BaseTableSortDirection = 'asc' | 'desc'

export type BaseTableSortState = {
  readonly columnId: string
  readonly direction: BaseTableSortDirection
}

export type BaseTableCellContext<TRow> = {
  readonly row: TRow
  readonly value: unknown
}

export type BaseTableColumnDef<TRow> = {
  readonly id: string
  readonly header: ReactNode
  readonly accessorKey?: keyof TRow & string
  readonly accessorFn?: (row: TRow) => unknown
  readonly cell?: (context: BaseTableCellContext<TRow>) => ReactNode
  readonly sortable?: boolean
  /** Horizontal cell alignment. Defaults to `start` (left). */
  readonly align?: BaseTableColumnAlignInput
  readonly hideable?: boolean
  readonly defaultVisible?: boolean
  readonly className?: string
}

export type BaseTableProps<TRow> = {
  readonly columns: readonly BaseTableColumnDef<TRow>[]
  readonly data: readonly TRow[]
  readonly getRowId: (row: TRow) => string
  readonly loading?: boolean
  readonly emptyMessage?: ReactNode
  readonly sort?: BaseTableSortState | null
  readonly onSortChange?: (sort: BaseTableSortState | null) => void
  readonly selectedRowIds?: readonly string[]
  readonly onSelectedRowIdsChange?: (ids: readonly string[]) => void
  readonly className?: string
  readonly 'aria-label'?: string
}
