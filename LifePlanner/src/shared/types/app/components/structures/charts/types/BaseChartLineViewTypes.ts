import type {
  BaseChartConfig,
  BaseChartDataPoint,
  BaseChartSeriesDefinition,
} from '@/shared/types/app/components/structures/charts/core/BaseChartTypes'

/**
 * Created at: 06/10/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Props for the {@link BaseChartLineView} presentation ({@link EnumBaseChartType.LINE}).
 */

export type BaseChartLineViewProps = {
  readonly data: readonly BaseChartDataPoint[]
  readonly xKey: string
  readonly series: readonly BaseChartSeriesDefinition[]
  readonly config: BaseChartConfig
  readonly showGrid: boolean
  readonly showLegend: boolean
}
