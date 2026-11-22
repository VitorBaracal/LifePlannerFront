import { EnumAppDictionary, type AppDictionaryId } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import {
  EnumBaseChartType,
  type BaseChartType,
} from '@/shared/enums/app/components/structures/charts/EnumBaseChartType'

/**
 * Created at: 06/10/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Registry of {@link BaseChart} types and implementation availability.
 */

export type BaseChartTypeRegistryEntry = {
  readonly id: BaseChartType
  readonly label: AppDictionaryId
}

export const EnumBaseChartTypeRegistry: Record<BaseChartType, BaseChartTypeRegistryEntry> =
  {
    [EnumBaseChartType.LINE]: {
      id: EnumBaseChartType.LINE,
      label: EnumAppDictionary.structures.CHART_LINE,
    },
    [EnumBaseChartType.BAR]: {
      id: EnumBaseChartType.BAR,
      label: EnumAppDictionary.structures.CHART_BAR,
    },
    [EnumBaseChartType.BAR_HORIZONTAL]: {
      id: EnumBaseChartType.BAR_HORIZONTAL,
      label: EnumAppDictionary.structures.CHART_HORIZONTAL,
    },
    [EnumBaseChartType.BAR_STACKED]: {
      id: EnumBaseChartType.BAR_STACKED,
      label: EnumAppDictionary.structures.CHART_STACKED,
    },
    [EnumBaseChartType.AREA]: {
      id: EnumBaseChartType.AREA,
      label: EnumAppDictionary.structures.CHART_AREA,
    },
    [EnumBaseChartType.GANTT]: {
      id: EnumBaseChartType.GANTT,
      label: EnumAppDictionary.structures.CHART_GANTT,
    },
    [EnumBaseChartType.DONUT]: {
      id: EnumBaseChartType.DONUT,
      label: EnumAppDictionary.structures.CHART_DONUT,
    },
  }

const IMPLEMENTED_BASE_CHART_TYPES = new Set<BaseChartType>([
  EnumBaseChartType.LINE,
  EnumBaseChartType.BAR,
  EnumBaseChartType.BAR_HORIZONTAL,
  EnumBaseChartType.BAR_STACKED,
  EnumBaseChartType.AREA,
  EnumBaseChartType.GANTT,
  EnumBaseChartType.DONUT,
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
export function getBaseChartTypeLabel(chartType: BaseChartType): AppDictionaryId {
  return EnumBaseChartTypeRegistry[chartType].label
}
