import type { AppDictionaryId } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import type { BaseChartType } from '@/shared/enums/app/components/structures/charts/EnumBaseChartType'
import { getBaseChartTypeLabel } from '@/shared/enums/app/components/structures/charts/EnumBaseChartTypeRegistry'
import type {
  BaseChartConfig,
  BaseChartSeriesDefinition,
} from '@/shared/types/app/components/structures/charts/core/BaseChartTypes'

/**
 * Created at: 06/10/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Pure helpers for {@link BaseChart} data, colors, and labels.
 */

export const DEFAULT_BASE_CHART_HEIGHT = 280

const CHART_COLOR_VAR_COUNT = 5

export type BaseChartMargin = {
  readonly top: number
  readonly right: number
  readonly bottom: number
  readonly left: number
}

/**
 * Copy key for a chart type name. The screen resolves it for the URL language.
 */
export function getBaseChartTypeCopyId(chartType: BaseChartType): AppDictionaryId {
  return getBaseChartTypeLabel(chartType)
}

/**
 * Merges optional config with per-series label and color overrides.
 */
export function mergeBaseChartConfig(
  series: readonly BaseChartSeriesDefinition[],
  config: BaseChartConfig = {},
): BaseChartConfig {
  const merged: BaseChartConfig = { ...config }

  for (const entry of series) {
    merged[entry.key] = {
      ...merged[entry.key],
      ...(entry.label !== undefined ? { label: entry.label } : {}),
      ...(entry.color !== undefined ? { color: entry.color } : {}),
    }
  }

  return merged
}

/**
 * Returns whether the chart has no plottable numeric values for the configured series.
 */
export function isBaseChartDataEmpty(
  data: readonly Record<string, unknown>[],
  series: readonly BaseChartSeriesDefinition[],
): boolean {
  if (data.length === 0 || series.length === 0) {
    return true
  }

  return !data.some((point) =>
    series.some((entry) => {
      const value = point[entry.key]
      return typeof value === 'number' && Number.isFinite(value)
    }),
  )
}

/**
 * Resolves the display label for one series key.
 */
export function resolveBaseChartSeriesLabel(
  seriesKey: string,
  config: BaseChartConfig,
  seriesDefinition?: BaseChartSeriesDefinition,
): string {
  return seriesDefinition?.label ?? config[seriesKey]?.label ?? seriesKey
}

/**
 * Resolves the stroke/fill color CSS value for one series.
 */
export function resolveBaseChartSeriesColor(
  seriesKey: string,
  seriesIndex: number,
  config: BaseChartConfig,
  seriesDefinition?: BaseChartSeriesDefinition,
): string {
  if (seriesDefinition?.color) {
    return seriesDefinition.color
  }

  const configColor = config[seriesKey]?.color
  if (configColor) {
    return configColor
  }

  const tokenIndex = (seriesIndex % CHART_COLOR_VAR_COUNT) + 1
  return `var(--chart-${tokenIndex})`
}

/**
 * Returns default chart margins based on legend visibility.
 */
export function resolveBaseChartMargin(showLegend: boolean): BaseChartMargin {
  return {
    top: 8,
    right: 8,
    bottom: showLegend ? 8 : 0,
    left: 0,
  }
}
