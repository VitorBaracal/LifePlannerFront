import type { BaseTableColumnAlignInput } from '@/shared/types/app/components/shared/table/core/BaseTableTypes'
import type { BaseTableFieldPresentation } from '@/shared/enums/app/core/EnumBaseTableFieldRegistry'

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
}
