import type { BaseTableColumnAlignInput } from '@/shared/types/app/components/structures/table/core/BaseTableTypes'
import type { BaseTableFieldPresentation } from '@/shared/enums/app/components/structures/table/core/EnumBaseTableFieldRegistry'

/**
 * Created at: 01/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Shared column definition shape for module and base table column registries.
 */

export type BaseTableColumnDefinition = {
  readonly id: string
  readonly accessorKey: string
  readonly header?: string
  readonly sortable?: boolean
  readonly hideable?: boolean
  readonly defaultVisible?: boolean
  readonly align?: BaseTableColumnAlignInput
  /** Overrides automatic presentation resolved from {@link EnumBaseTableFieldRegistry}. */
  readonly presentation?: BaseTableFieldPresentation
  /** When set, overrides automatic groupable detection for the groups drawer. */
  readonly groupable?: boolean
  /** Share of the total table width (0–100). Visible columns are normalized to sum to 100. */
  readonly widthPercent?: number
}
