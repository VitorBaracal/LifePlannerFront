/**
 * Created at: 19/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Places a Gantt tip over the plot so a short chart does not clip it.
 */

const VIEWPORT_PAD = 8

export type BaseChartGanttTipBox = {
  readonly top: number
  readonly left: number
}

/**
 * Anchors the tip to the top-right of the plot and keeps it inside the viewport.
 */
export function resolveBaseChartGanttTipBox(
  plot: Pick<DOMRect, 'top' | 'right'>,
  tipWidth: number,
  tipHeight: number,
  viewportWidth: number,
  viewportHeight: number,
): BaseChartGanttTipBox {
  const maxLeft = Math.max(VIEWPORT_PAD, viewportWidth - tipWidth - VIEWPORT_PAD)
  const maxTop = Math.max(VIEWPORT_PAD, viewportHeight - tipHeight - VIEWPORT_PAD)
  const left = Math.min(Math.max(plot.right - tipWidth, VIEWPORT_PAD), maxLeft)
  const top = Math.min(Math.max(plot.top + 4, VIEWPORT_PAD), maxTop)

  return { top, left }
}
