import {
  EnumBaseChartType,
  type BaseChartType,
} from '@/shared/enums/app/core/EnumBaseChartType'

/**
 * Created at: 06/10/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Registry of {@link BaseChart} types and implementation availability.
 */

export type BaseChartTypeRegistryEntry = {
  readonly id: BaseChartType
  readonly label: string
}

export const EnumBaseChartTypeRegistry: Record<BaseChartType, BaseChartTypeRegistryEntry> =
  {
    [EnumBaseChartType.LINE]: {
      id: EnumBaseChartType.LINE,
      label: 'Line',
    },
    [EnumBaseChartType.BAR]: {
      id: EnumBaseChartType.BAR,
      label: 'Bar',
    },
    [EnumBaseChartType.BAR_HORIZONTAL]: {
      id: EnumBaseChartType.BAR_HORIZONTAL,
      label: 'Horizontal bar',
    },
    [EnumBaseChartType.BAR_STACKED]: {
      id: EnumBaseChartType.BAR_STACKED,
      label: 'Stacked bar',
    },
    [EnumBaseChartType.AREA]: {
      id: EnumBaseChartType.AREA,
      label: 'Area',
    },
  }

const IMPLEMENTED_BASE_CHART_TYPES = new Set<BaseChartType>([
  EnumBaseChartType.LINE,
  EnumBaseChartType.BAR,
  EnumBaseChartType.BAR_HORIZONTAL,
  EnumBaseChartType.BAR_STACKED,
  EnumBaseChartType.AREA,
])

/**
 * Returns whether a chart type is implemented in {@link BaseChart}.
 */
export function isBaseChartTypeImplemented(chartType: BaseChartType): boolean {
  return IMPLEMENTED_BASE_CHART_TYPES.has(chartType)
}

/**
 * Returns the display label for a chart type id.
 */
export function getBaseChartTypeLabel(chartType: BaseChartType): string {
  return EnumBaseChartTypeRegistry[chartType].label
}
