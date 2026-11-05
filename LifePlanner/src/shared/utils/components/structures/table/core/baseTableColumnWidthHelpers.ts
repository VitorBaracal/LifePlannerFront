import type { CSSProperties } from 'react'

/**
 * Created at: 21/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Helpers for resolving percentage-based column widths on {@link BaseTable}.
 */

type BaseTableColumnWidthInput = {
  readonly widthPercent?: number
}

/**
 * Normalizes column width percentages so visible data columns sum to 100.
 */
export function resolveBaseTableColumnWidthPercents(
  columns: readonly BaseTableColumnWidthInput[],
): readonly number[] {
  if (columns.length === 0) {
    return []
  }

  const rawPercents = columns.map((column) => Math.max(column.widthPercent ?? 0, 0))
  const totalPercent = rawPercents.reduce((sum, value) => sum + value, 0)

  if (totalPercent <= 0) {
    const equalPercent = 100 / columns.length

    return columns.map(() => equalPercent)
  }

  if (totalPercent === 100) {
    return rawPercents
  }

  return rawPercents.map((value) => (value / totalPercent) * 100)
}

/**
 * Builds an inline width style for a table column percentage.
 */
export function getBaseTableColumnWidthStyle(widthPercent: number): CSSProperties {
  return { width: `${widthPercent}%` }
}
