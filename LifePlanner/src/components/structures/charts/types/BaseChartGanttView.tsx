import { useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import type { BaseChartGanttProps } from '@/shared/types/app/components/structures/charts/core/BaseChartTypes'
import {
  resolveBaseChartGanttTipBox,
  type BaseChartGanttTipBox,
} from '@/shared/utils/components/structures/charts/types/resolveBaseChartGanttTipBox'

/**
 * Created at: 19/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Simplified Gantt for {@link EnumBaseChartType.GANTT}. Today stays centered by the caller.
 */

type BaseChartGanttViewProps = Omit<BaseChartGanttProps, 'chartType' | 'loading' | 'emptyMessage'>

export function BaseChartGanttView({
  bars,
  ticks,
  today,
  legend,
  renderTip,
  className,
  'aria-label': ariaLabel,
}: BaseChartGanttViewProps) {
  const [activeId, setActiveId] = useState<string | null>(null)
  const [tipBox, setTipBox] = useState<BaseChartGanttTipBox | null>(null)
  const plotRef = useRef<HTMLDivElement>(null)
  const tipRef = useRef<HTMLDivElement>(null)
  const activeBar = bars.find((bar) => bar.id === activeId) ?? null
  const tip = activeBar == null || renderTip == null ? null : renderTip(activeBar)

  useLayoutEffect(() => {
    if (activeId == null) {
      setTipBox(null)
      return
    }

    function placeTip() {
      const plot = plotRef.current
      const node = tipRef.current

      if (plot == null || node == null) {
        return
      }

      setTipBox(
        resolveBaseChartGanttTipBox(
          plot.getBoundingClientRect(),
          node.offsetWidth,
          node.offsetHeight,
          window.innerWidth,
          window.innerHeight,
        ),
      )
    }

    placeTip()
    window.addEventListener('resize', placeTip)
    window.addEventListener('scroll', placeTip, true)

    return () => {
      window.removeEventListener('resize', placeTip)
      window.removeEventListener('scroll', placeTip, true)
    }
  }, [activeId])

  return (
    <div className={className} aria-label={ariaLabel}>
      {legend != null && legend.length > 0 ? (
        <ul className="base-chart-gantt__legend">
          {legend.map((item) => (
            <li key={item.id}>
              <span
                className="base-chart-gantt__swatch"
                style={{ ['--gantt-bar' as string]: item.color }}
              />
              {item.label}
            </li>
          ))}
        </ul>
      ) : null}
      <div className="base-chart-gantt__plot" ref={plotRef}>
        <div className="base-chart-gantt__axis" aria-hidden="true">
          <span className="base-chart-gantt__axis-gutter" />
          <div className="base-chart-gantt__axis-scale">
            {ticks.map((tick) =>
              tick.at > 94 ? null : (
                <span
                  key={tick.id}
                  className={tick.at === 50 ? 'is-today' : undefined}
                  style={{ left: `${tick.at}%` }}
                >
                  {tick.label}
                </span>
              ),
            )}
          </div>
        </div>
        <div className="base-chart-gantt__rows">
          {ticks.map((tick) => (
            <span
              key={tick.id}
              className="base-chart-gantt__gridline"
              style={{ left: `calc(var(--gantt-label) + (100% - var(--gantt-label)) * ${tick.at / 100})` }}
            />
          ))}
          {bars.map((bar) => (
            <div className="base-chart-gantt__row" key={bar.id}>
              <span className="base-chart-gantt__name">{bar.label}</span>
              <div className="base-chart-gantt__track">
                <button
                  type="button"
                  className="base-chart-gantt__bar"
                  style={{
                    left: `${bar.left}%`,
                    width: `${bar.width}%`,
                    ['--gantt-bar' as string]: bar.color,
                  }}
                  aria-label={`${bar.label} ${bar.percent}%`}
                  onMouseEnter={() => setActiveId(bar.id)}
                  onMouseLeave={() => setActiveId((current) => (current === bar.id ? null : current))}
                  onFocus={() => setActiveId(bar.id)}
                  onBlur={() => setActiveId((current) => (current === bar.id ? null : current))}
                >
                  <span className="base-chart-gantt__track-fill" />
                  <span className="base-chart-gantt__fill" style={{ width: `${bar.percent}%` }} />
                </button>
              </div>
            </div>
          ))}
          {today != null ? (
            <div
              className="base-chart-gantt__today"
              style={{ left: `calc(var(--gantt-label) + (100% - var(--gantt-label)) * ${today.at / 100})` }}
            >
              <span>{today.label}</span>
            </div>
          ) : null}
        </div>
      </div>
      {tip != null ? <GanttTip tip={tip} tipBox={tipBox} tipRef={tipRef} /> : null}
    </div>
  )
}

function GanttTip({
  tip,
  tipBox,
  tipRef,
}: {
  readonly tip: ReactNode
  readonly tipBox: BaseChartGanttTipBox | null
  readonly tipRef: RefObject<HTMLDivElement | null>
}) {
  return createPortal(
    <div
      ref={tipRef}
      className="base-chart-gantt__tip"
      role="tooltip"
      style={tipBox == null ? { top: 0, left: -9999 } : { top: tipBox.top, left: tipBox.left }}
    >
      {tip}
    </div>,
    document.body,
  )
}
