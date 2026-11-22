/**
 * Created at: 06/10/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Enum responsible for shared {@link BaseChart} presentation types.
 */

export const EnumBaseChartType = {
  LINE: 'line',
  BAR: 'bar',
  BAR_HORIZONTAL: 'bar-horizontal',
  BAR_STACKED: 'bar-stacked',
  AREA: 'area',
  GANTT: 'gantt',
  DONUT: 'donut',
} as const

export type BaseChartType = (typeof EnumBaseChartType)[keyof typeof EnumBaseChartType]
