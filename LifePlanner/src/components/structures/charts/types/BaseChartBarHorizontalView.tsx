import {
  Bar,
  BarChart,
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
 * Description: Horizontal bars for {@link EnumBaseChartType.BAR_HORIZONTAL}.
 */

/**
 * Renders categories on the vertical axis so bar length is read left to right.
 */
export function BaseChartBarHorizontalView({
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
      <BarChart data={[...data]} layout="vertical" margin={margin}>
        {showGrid ? (
          <CartesianGrid
            stroke="var(--base-chart-grid-stroke)"
            strokeDasharray="4 4"
            horizontal={false}
          />
        ) : null}
        <XAxis
          type="number"
          tick={{ fill: 'var(--base-chart-axis-tick)' }}
          tickLine={false}
          axisLine={{ stroke: 'var(--base-chart-axis-line)' }}
        />
        <YAxis
          type="category"
          dataKey={xKey}
          tick={{ fill: 'var(--base-chart-axis-tick)' }}
          tickLine={false}
          axisLine={false}
          width={96}
        />
        <Tooltip
          cursor={{ fill: 'var(--base-chart-cursor-stroke)' }}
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
        {series.map((entry, index) => (
          <Bar
            key={entry.key}
            dataKey={entry.key}
            name={resolveBaseChartSeriesLabel(entry.key, config, entry)}
            fill={resolveBaseChartSeriesColor(entry.key, index, config, entry)}
            radius={[0, 4, 4, 0]}
            isAnimationActive={false}
          />
        ))}
      </BarChart>
    </ResponsiveContainer>
  )
}
