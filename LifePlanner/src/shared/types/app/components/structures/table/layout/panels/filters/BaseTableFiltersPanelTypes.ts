import type { WebServiceFilterFieldDefinitionType } from '@/shared/types/api/core/structures/WebServiceFilterFieldDefinitionType'

/**
 * Created at: 01/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Type definitions for the dynamic data table filters drawer panel.
 */

/** Filter values keyed by web service field name. Multi-value fields use string arrays. */
export type BaseTableFilterValues = Record<string, readonly string[]>

export type BaseTableFiltersPanelProps = {
  readonly entityFilters: readonly WebServiceFilterFieldDefinitionType[]
  readonly dateFilters: readonly WebServiceFilterFieldDefinitionType[]
  readonly values: BaseTableFilterValues
  readonly onValuesChange: (values: BaseTableFilterValues) => void
  readonly onApply: () => void
  readonly onClear: () => void
  readonly loading?: boolean
  readonly structureLoading?: boolean
  readonly className?: string
}
