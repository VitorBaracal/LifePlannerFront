/**
 * Created at: 06/10/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Enum responsible for shared {@link BaseChart} presentation types.
 */

export const EnumBaseChartType = {
  LINE: 'line',
  BAR: 'bar',
} as const

export type BaseChartType = (typeof EnumBaseChartType)[keyof typeof EnumBaseChartType]
