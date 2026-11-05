import type { BaseTableColumnDef } from '@/shared/types/app/components/structures/table/core/BaseTableTypes'

/**
 * Created at: 07/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Type definitions for the data table fields (column visibility) settings sub-panel.
 */
export type BaseTableFieldsPanelProps<TRow> = {
  readonly columns: readonly BaseTableColumnDef<TRow>[]
  readonly visibleColumnIds: readonly string[]
  readonly onVisibleColumnIdsChange: (nextIds: readonly string[]) => void
  readonly className?: string
}
