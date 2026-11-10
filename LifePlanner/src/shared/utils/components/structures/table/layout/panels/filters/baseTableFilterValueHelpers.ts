import type { BaseTableFilterValues } from '@/shared/types/app/components/structures/table/layout/panels/filters/BaseTableFiltersPanelTypes'

/**
 * Created at: 01/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Helpers for dynamic data table filter drawer state.
 */

/**
 * Returns true when at least one filter field has a non-empty value.
 */
export function hasActiveBaseTableFilterValues(values: BaseTableFilterValues): boolean {
  return Object.values(values).some((fieldValues) =>
    fieldValues.some((value) => value.trim().length > 0),
  )
}

/**
 * Parses comma-separated input into trimmed non-empty values.
 */
export function parseMultiValueFilterInput(input: string): readonly string[] {
  return input
    .split(',')
    .map((value) => value.trim())
    .filter((value) => value.length > 0)
}

/**
 * Formats a camelCase filter field name for display.
 */
export function formatBaseTableFilterFieldLabel(fieldName: string): string {
  const withSpaces = fieldName.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/_/g, ' ')

  return withSpaces.charAt(0).toUpperCase() + withSpaces.slice(1)
}

export {
  toIsoDateTimeValue as toIsoDateTimeFilterValue,
  toDateTimeLocalInputValue,
} from '@/shared/utils/components/core/inputs/dateTimeFieldHelpers'
