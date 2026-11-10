import type { BaseTableColumnDefinition } from '@/shared/types/app/components/structures/table/core/BaseTableColumnDefinition'
import type { BaseTableProps } from '@/shared/types/app/components/structures/table/core/BaseTableTypes'

/**
 * Created at: 21/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Type definitions for grouped list presentation built on {@link BaseTable}.
 */

export type BaseTableGroupedViewProps<TRow> = BaseTableProps<TRow> & {
  /** Active group column id resolved from the groups drawer selection. */
  readonly groupByColumnId?: string | null
  /** Column definitions used to resolve group badge presentation. */
  readonly groupColumnDefinitions?: readonly BaseTableColumnDefinition[]
}
