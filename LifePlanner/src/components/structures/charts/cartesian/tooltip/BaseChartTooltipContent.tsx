import type { BaseChartConfig } from '@/shared/types/app/components/structures/charts/core/BaseChartTypes'

/**
 * Created at: 06/10/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Themed tooltip body for {@link BaseChart} Cartesian charts.
 */

type BaseChartTooltipContentProps = {
  readonly config: BaseChartConfig
  readonly active?: boolean
  readonly label?: string | number
  readonly payload?: ReadonlyArray<Record<string, unknown>>
}

/**
 * Renders tooltip rows using config labels and series colors.
 */
export function BaseChartTooltipContent({
  config,
  active,
  label,
  payload,
}: BaseChartTooltipContentProps) {
  if (!active || !payload?.length) {
    return null
  }

  return (
    <div className="base-chart__tooltip">
      {label !== undefined && label !== '' ? (
        <p className="base-chart__tooltip-label">{String(label)}</p>
      ) : null}
      <ul className="base-chart__tooltip-list">
        {payload.map((entry, index) => {
          const dataKey = entry.dataKey
          const name = entry.name
          const key =
            typeof dataKey === 'string' || typeof dataKey === 'number'
              ? String(dataKey)
              : typeof name === 'string' || typeof name === 'number'
                ? String(name)
                : `series-${index}`
          const displayLabel =
            config[key]?.label ??
            (typeof name === 'string' || typeof name === 'number' ? String(name) : key)
          const color =
            (typeof entry.color === 'string' ? entry.color : undefined) ??
            config[key]?.color ??
            'var(--color-text)'
          const value = entry.value

          return (
            <li key={key} className="base-chart__tooltip-row">
              <span
                className="base-chart__tooltip-dot"
                style={{ backgroundColor: color }}
                aria-hidden="true"
              />
              <span className="base-chart__tooltip-name">{displayLabel}</span>
              <span className="base-chart__tooltip-value">
                {typeof value === 'string' || typeof value === 'number' ? value : '—'}
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
