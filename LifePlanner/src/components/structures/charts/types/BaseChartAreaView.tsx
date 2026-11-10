import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { BaseChartTooltipContent } from '@/components/structures/charts/cartesian/tooltip/BaseChartTooltipContent'
import {
  resolveBaseChartMargin,
  resolveBaseChartSeriesColor,
  resolveBaseChartSeriesLabel,
} from '@/shared/utils/components/structures/charts/core/baseChartHelpers'
import type { BaseChartLineViewProps } from '@/shared/types/app/components/structures/charts/types/BaseChartLineViewTypes'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Area chart filled down to zero for {@link EnumBaseChartType.AREA}.
 */

/**
 * Renders a line filled to the zero baseline.
 */
export function BaseChartAreaView({
  data,
  xKey,
  series,
  config,
  showGrid,
  showLegend,
}: BaseChartLineViewProps) {
  const margin = resolveBaseChartMargin(showLegend)

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={[...data]} margin={margin}>
        {showGrid ? (
          <CartesianGrid
            stroke="var(--base-chart-grid-stroke)"
            strokeDasharray="4 4"
            vertical={false}
          />
        ) : null}
        <XAxis
          dataKey={xKey}
          tick={{ fill: 'var(--base-chart-axis-tick)' }}
          tickLine={false}
          axisLine={{ stroke: 'var(--base-chart-axis-line)' }}
          dy={8}
        />
        <YAxis
          tick={{ fill: 'var(--base-chart-axis-tick)' }}
          tickLine={false}
          axisLine={false}
          width={40}
        />
        <Tooltip
          cursor={{ stroke: 'var(--base-chart-cursor-stroke)' }}
          content={({ active, label, payload }) => (
            <BaseChartTooltipContent
              config={config}
              active={active}
              label={label}
              payload={payload as unknown as ReadonlyArray<Record<string, unknown>> | undefined}
            />
          )}
        />
        {showLegend ? (
          <Legend
            formatter={(value) =>
              resolveBaseChartSeriesLabel(
                value,
                config,
                series.find((entry) => entry.key === value),
              )
            }
          />
        ) : null}
        {series.map((entry, index) => {
          const color = resolveBaseChartSeriesColor(entry.key, index, config, entry)
          return (
            <Area
              key={entry.key}
              type="monotone"
              dataKey={entry.key}
              name={resolveBaseChartSeriesLabel(entry.key, config, entry)}
              stroke={color}
              fill={color}
              fillOpacity={0.2}
              strokeWidth={2}
              connectNulls={false}
              isAnimationActive={false}
            />
          )
        })}
      </AreaChart>
    </ResponsiveContainer>
  )
}
