import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import type { BaseChartDonutProps } from '@/shared/types/app/components/structures/charts/core/BaseChartTypes'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import {
  resolveBaseChartDonutShares,
  resolveBaseChartDonutTotal,
  type BaseChartDonutShare,
} from '@/shared/utils/components/structures/charts/types/baseChartDonutHelpers'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Donut for {@link EnumBaseChartType.DONUT}. Few slices, the total in the center, and a legend with value and share.
 */

const EMPTY_RING: BaseChartDonutShare = {
  id: 'empty',
  label: '',
  value: 1,
  color: 'var(--color-border)',
  percent: 0,
}

type BaseChartDonutViewProps = Omit<BaseChartDonutProps, 'chartType' | 'loading' | 'emptyMessage'>

export function BaseChartDonutView({
  slices,
  centerLabel,
  height = 220,
  className,
  'aria-label': ariaLabel,
}: BaseChartDonutViewProps) {
  const shares = resolveBaseChartDonutShares(slices)
  const total = resolveBaseChartDonutTotal(shares)
  const drawn = shares.filter((share) => share.value > 0)
  const ringData = drawn.length > 0 ? drawn : [EMPTY_RING]

  return (
    <div
      className={joinClassNames('base-chart', 'base-chart-donut', className)}
      style={{ ['--base-chart-height' as string]: `${height}px` }}
      role="img"
      aria-label={`${ariaLabel ?? ''} ${shares.map((share) => `${share.label} ${share.value}`).join(', ')}`.trim()}
    >
      <div className="base-chart-donut__ring" style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={[...ringData]}
              dataKey="value"
              nameKey="label"
              innerRadius="64%"
              outerRadius="92%"
              paddingAngle={drawn.length > 1 ? 2 : 0}
              stroke="none"
              isAnimationActive={false}
            >
              {ringData.map((share) => (
                <Cell key={share.id} fill={share.color} />
              ))}
            </Pie>
            {drawn.length > 0 ? (
              <Tooltip
                allowEscapeViewBox={{ x: true, y: true }}
                wrapperStyle={{ zIndex: 3, pointerEvents: 'none' }}
                content={({ active, payload }) => {
                  const share = active ? (payload?.[0]?.payload as BaseChartDonutShare | undefined) : undefined

                  if (share == null) {
                    return null
                  }

                  return (
                    <div className="base-chart__tooltip">
                      <p className="base-chart__tooltip-label">{share.label}</p>
                      <ul className="base-chart__tooltip-list">
                        <li className="base-chart__tooltip-row">
                          <span className="base-chart__tooltip-dot" style={{ background: share.color }} />
                          <span>{share.percent}%</span>
                          <span className="base-chart__tooltip-value">{share.value}</span>
                        </li>
                      </ul>
                    </div>
                  )
                }}
              />
            ) : null}
          </PieChart>
        </ResponsiveContainer>
        <div className="base-chart-donut__center" aria-hidden="true">
          <b>{total}</b>
          {centerLabel ? <span>{centerLabel}</span> : null}
        </div>
      </div>
      <ul className="base-chart-donut__legend">
        {shares.map((share) => (
          <li key={share.id} className="base-chart-donut__legend-item">
            <i style={{ background: share.color }} aria-hidden="true" />
            <span className="base-chart-donut__legend-label">{share.label}</span>
            <span className="base-chart-donut__legend-value">{share.value}</span>
            <span className="base-chart-donut__legend-share">{share.percent}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
