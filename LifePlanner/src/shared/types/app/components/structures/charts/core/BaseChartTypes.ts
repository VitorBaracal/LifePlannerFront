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

export type BaseChartGanttBar = {
  readonly id: string
  readonly label: string
  readonly left: number
  readonly width: number
  readonly percent: number
  readonly color: string
}

export type BaseChartGanttTick = {
  readonly id: string
  readonly at: number
  readonly label: string
}

export type BaseChartGanttLegendItem = {
  readonly id: string
  readonly label: string
  readonly color: string
}

export type BaseChartGanttToday = {
  readonly at: number
  readonly label: string
}

type BaseChartFrameProps = {
  readonly loading?: boolean
  readonly emptyMessage?: ReactNode
  readonly className?: string
  readonly 'aria-label'?: string
}

export type BaseChartDonutSlice = {
  readonly id: string
  readonly label: string
  readonly value: number
  readonly color: string
}

export type BaseChartCartesianProps = BaseChartFrameProps & {
  readonly chartType: Exclude<BaseChartType, 'gantt' | 'donut'>
  readonly data: readonly BaseChartDataPoint[]
  readonly xKey: string
  readonly series: readonly BaseChartSeriesDefinition[]
  readonly config?: BaseChartConfig
  readonly height?: number
  readonly showGrid?: boolean
  readonly showLegend?: boolean
}

export type BaseChartGanttProps = BaseChartFrameProps & {
  readonly chartType: 'gantt'
  readonly bars: readonly BaseChartGanttBar[]
  readonly ticks: readonly BaseChartGanttTick[]
  readonly today?: BaseChartGanttToday | null
  readonly legend?: readonly BaseChartGanttLegendItem[]
  readonly renderTip?: (bar: BaseChartGanttBar) => ReactNode
}

export type BaseChartDonutProps = BaseChartFrameProps & {
  readonly chartType: 'donut'
  readonly slices: readonly BaseChartDonutSlice[]
  readonly centerLabel?: string
  readonly height?: number
}

export type BaseChartProps = BaseChartCartesianProps | BaseChartGanttProps | BaseChartDonutProps

export type BaseChartContainerProps = {
  readonly height: number
  readonly className?: string
  readonly 'aria-label'?: string
  readonly children: ReactNode
}
