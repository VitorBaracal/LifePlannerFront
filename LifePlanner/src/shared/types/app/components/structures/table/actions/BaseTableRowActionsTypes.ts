import type { ReactNode } from 'react'
import type { BaseTableColumnAlignInput } from '@/shared/types/app/components/structures/table/core/BaseTableTypes'

/**
 * Created at: 21/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Type definitions for optional row action menus on {@link BaseTable}.
 */

/** Stable column id reserved for the appended actions column. */
export const BASE_TABLE_ACTIONS_COLUMN_ID = '__rowActions'

export type BaseTableRowActionContext<TRow> = {
  readonly row: TRow
  readonly rowId: string
}

export type BaseTableRowAction<TRow = unknown> = {
  readonly id: string
  readonly label: string
  readonly icon?: ReactNode
  readonly onClick?: (context: BaseTableRowActionContext<TRow>) => void
}

export type BaseTableActionsConfig<TRow> = {
  readonly header?: ReactNode
  readonly align?: BaseTableColumnAlignInput
  readonly items:
    | readonly BaseTableRowAction<TRow>[]
    | ((
        context: BaseTableRowActionContext<TRow>,
      ) => readonly BaseTableRowAction<TRow>[])
}

/** Handlers wired by entity hooks/views for default CRUD row actions. */
export type BaseTableRowMutations<TRow> = {
  readonly onEdit?: (context: BaseTableRowActionContext<TRow>) => void
  readonly onDelete?: (context: BaseTableRowActionContext<TRow>) => void
}

export type BuildBaseTableCrudActionsOptions<TRow> = BaseTableRowMutations<TRow> & {
  readonly header?: ReactNode
  readonly align?: BaseTableColumnAlignInput
  readonly labels?: {
    readonly edit?: string
    readonly delete?: string
  }
  readonly showEdit?: boolean
  readonly showDelete?: boolean
}
