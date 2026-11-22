import { BaseChartContainer } from '@/components/structures/charts/core/BaseChartContainer'
import { BaseChartAreaView } from '@/components/structures/charts/types/BaseChartAreaView'
import { BaseChartBarHorizontalView } from '@/components/structures/charts/types/BaseChartBarHorizontalView'
import { BaseChartBarStackedView } from '@/components/structures/charts/types/BaseChartBarStackedView'
import { BaseChartBarView } from '@/components/structures/charts/types/BaseChartBarView'
import { BaseChartDonutView } from '@/components/structures/charts/types/BaseChartDonutView'
import { BaseChartGanttView } from '@/components/structures/charts/types/BaseChartGanttView'
import { BaseChartLineView } from '@/components/structures/charts/types/BaseChartLineView'
import { EnumBaseChartType } from '@/shared/enums/app/components/structures/charts/EnumBaseChartType'
import { isBaseChartTypeImplemented } from '@/shared/enums/app/components/structures/charts/EnumBaseChartTypeRegistry'
import type { BaseChartProps } from '@/shared/types/app/components/structures/charts/core/BaseChartTypes'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import {
  DEFAULT_BASE_CHART_HEIGHT,
  getBaseChartTypeCopyId,
  isBaseChartDataEmpty,
  mergeBaseChartConfig,
} from '@/shared/utils/components/structures/charts/core/baseChartHelpers'

/**
 * Created at: 06/10/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Chart structure; dispatches by {@link EnumBaseChartType}.
 */

/**
 * Renders a themed chart from tabular data and series definitions.
 */
export function BaseChart(props: BaseChartProps) {
  if (props.chartType === EnumBaseChartType.GANTT) {
    return <BaseChartGanttBranch {...props} />
  }

  if (props.chartType === EnumBaseChartType.DONUT) {
    return <BaseChartDonutBranch {...props} />
  }

  return <BaseChartCartesian {...props} />
}

function BaseChartDonutBranch({
  slices,
  centerLabel,
  height,
  loading = false,
  emptyMessage,
  className,
  'aria-label': ariaLabel = 'Chart',
}: Extract<BaseChartProps, { chartType: 'donut' }>) {
  const dictionary = useAppDictionary()

  if (loading || slices.length === 0) {
    return (
      <div
        className={joinClassNames('base-chart', 'base-chart--state', className)}
        style={height != null ? { ['--base-chart-height' as string]: `${height}px` } : undefined}
        role="status"
        aria-label={ariaLabel}
      >
        <p className="base-chart__state">
          {loading
            ? dictionary(EnumAppDictionary.structures.CHART_LOADING)
            : (emptyMessage ?? dictionary(EnumAppDictionary.structures.CHART_EMPTY))}
        </p>
      </div>
    )
  }

  return (
    <BaseChartDonutView
      slices={slices}
      centerLabel={centerLabel}
      height={height}
      className={className}
      aria-label={ariaLabel}
    />
  )
}

function BaseChartGanttBranch({
  bars,
  ticks,
  today,
  legend,
  renderTip,
  loading = false,
  emptyMessage,
  className,
  'aria-label': ariaLabel = 'Chart',
}: Extract<BaseChartProps, { chartType: 'gantt' }>) {
  const dictionary = useAppDictionary()

  if (loading) {
    return (
      <div className={joinClassNames('base-chart', 'base-chart--state', className)} role="status" aria-label={ariaLabel}>
        <p className="base-chart__state">{dictionary(EnumAppDictionary.structures.CHART_LOADING)}</p>
      </div>
    )
  }

  if (bars.length === 0) {
    return (
      <div className={joinClassNames('base-chart', 'base-chart--state', className)} role="status" aria-label={ariaLabel}>
        <p className="base-chart__state">{emptyMessage ?? dictionary(EnumAppDictionary.structures.CHART_EMPTY)}</p>
      </div>
    )
  }

  return (
    <BaseChartGanttView
      bars={bars}
      ticks={ticks}
      today={today}
      legend={legend}
      renderTip={renderTip}
      className={className}
      aria-label={ariaLabel}
    />
  )
}

function BaseChartCartesian({
  chartType,
  data,
  xKey,
  series,
  config,
  height = DEFAULT_BASE_CHART_HEIGHT,
  showGrid = true,
  showLegend = true,
  loading = false,
  emptyMessage,
  className,
  'aria-label': ariaLabel = 'Chart',
}: Exclude<BaseChartProps, { chartType: 'gantt' | 'donut' }>) {
  const dictionary = useAppDictionary()
  const resolvedEmpty = emptyMessage ?? dictionary(EnumAppDictionary.structures.CHART_EMPTY)
  const mergedConfig = mergeBaseChartConfig(series, config ?? {})

  if (loading) {
    return (
      <div
        className={joinClassNames('base-chart', 'base-chart--state', className)}
        style={{ ['--base-chart-height' as string]: `${height}px` }}
        role="status"
        aria-label={ariaLabel}
      >
        <p className="base-chart__state">{dictionary(EnumAppDictionary.structures.CHART_LOADING)}</p>
      </div>
    )
  }

  if (!isBaseChartTypeImplemented(chartType)) {
    return (
      <div
        className={joinClassNames('base-chart', 'base-chart--state', className)}
        style={{ ['--base-chart-height' as string]: `${height}px` }}
        role="status"
        aria-label={ariaLabel}
      >
        <p className="base-chart__state">
          {dictionary(EnumAppDictionary.structures.CHART_COMING_SOON, {
            type: dictionary(getBaseChartTypeCopyId(chartType)),
          })}
        </p>
      </div>
    )
  }

  if (isBaseChartDataEmpty(data, series)) {
    return (
      <div
        className={joinClassNames('base-chart', 'base-chart--state', className)}
        style={{ ['--base-chart-height' as string]: `${height}px` }}
        role="status"
        aria-label={ariaLabel}
      >
        <p className="base-chart__state">{resolvedEmpty}</p>
      </div>
    )
  }

  return (
    <BaseChartContainer height={height} className={className} aria-label={ariaLabel}>
      {chartType === EnumBaseChartType.LINE ? (
        <BaseChartLineView
          data={data}
          xKey={xKey}
          series={series}
          config={mergedConfig}
          showGrid={showGrid}
          showLegend={showLegend}
        />
      ) : null}
      {chartType === EnumBaseChartType.BAR ? (
        <BaseChartBarView
          data={data}
          xKey={xKey}
          series={series}
          config={mergedConfig}
          showGrid={showGrid}
          showLegend={showLegend}
        />
      ) : null}
      {chartType === EnumBaseChartType.BAR_HORIZONTAL ? (
        <BaseChartBarHorizontalView
          data={data}
          xKey={xKey}
          series={series}
          config={mergedConfig}
          showGrid={showGrid}
          showLegend={showLegend}
        />
      ) : null}
      {chartType === EnumBaseChartType.BAR_STACKED ? (
        <BaseChartBarStackedView
          data={data}
          xKey={xKey}
          series={series}
          config={mergedConfig}
          showGrid={showGrid}
          showLegend={showLegend}
        />
      ) : null}
      {chartType === EnumBaseChartType.AREA ? (
        <BaseChartAreaView
          data={data}
          xKey={xKey}
          series={series}
          config={mergedConfig}
          showGrid={showGrid}
          showLegend={showLegend}
        />
      ) : null}
    </BaseChartContainer>
  )
}
