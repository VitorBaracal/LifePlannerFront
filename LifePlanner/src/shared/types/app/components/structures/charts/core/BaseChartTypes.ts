import type { ReactNode } from 'react'
import type { BaseChartType } from '@/shared/enums/app/components/structures/charts/EnumBaseChartType'

/**
 * Created at: 06/10/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Core type definitions for the {@link BaseChart} shared chart widget.
 */

export type BaseChartDataPoint = Record<string, string | number | null | undefined>

export type BaseChartSeriesDefinition = {
  readonly key: string
  readonly label?: string
  readonly color?: string
}

export type BaseChartConfigEntry = {
  readonly label?: string
  readonly color?: string
}

export type BaseChartConfig = Record<string, BaseChartConfigEntry>

export type BaseChartProps = {
  readonly chartType: BaseChartType
  readonly data: readonly BaseChartDataPoint[]
  readonly xKey: string
  readonly series: readonly BaseChartSeriesDefinition[]
  readonly config?: BaseChartConfig
  readonly height?: number
  readonly showGrid?: boolean
  readonly showLegend?: boolean
  readonly loading?: boolean
  readonly emptyMessage?: ReactNode
  readonly className?: string
  readonly 'aria-label'?: string
}

export type BaseChartContainerProps = {
  readonly height: number
  readonly className?: string
  readonly 'aria-label'?: string
  readonly children: ReactNode
}
