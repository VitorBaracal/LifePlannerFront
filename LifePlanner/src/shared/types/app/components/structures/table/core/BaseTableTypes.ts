import type { ReactNode } from 'react'
import type { BaseTableActionsConfig } from '@/shared/types/app/components/structures/table/actions/BaseTableRowActionsTypes'
import type { BaseTableColumnDefinition } from '@/shared/types/app/components/structures/table/core/BaseTableColumnDefinition'

export type {
  BaseTableActionsConfig,
  BaseTableRowAction,
  BaseTableRowActionContext,
  BaseTableRowMutations,
  BuildBaseTableCrudActionsOptions,
} from '@/shared/types/app/components/structures/table/actions/BaseTableRowActionsTypes'
export { BASE_TABLE_ACTIONS_COLUMN_ID } from '@/shared/types/app/components/structures/table/actions/BaseTableRowActionsTypes'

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
  /** Share of the total table width (0–100). Visible columns are normalized to sum to 100. */
  readonly widthPercent?: number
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
  /** When set, appends a fixed trailing Action column with a row menu trigger. */
  readonly actions?: BaseTableActionsConfig<TRow>
  /** Active group column id resolved from the groups drawer selection. */
  readonly groupByColumnId?: string | null
  /** Column definitions used to resolve group badge presentation. */
  readonly groupColumnDefinitions?: readonly BaseTableColumnDefinition[]
  /** Optional normalized keys defining grouped section order. */
  readonly groupSortOrder?: readonly string[]
}
