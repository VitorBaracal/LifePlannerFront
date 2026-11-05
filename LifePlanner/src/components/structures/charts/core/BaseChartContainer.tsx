import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { BaseChartContainerProps } from '@/shared/types/app/components/structures/charts/core/BaseChartTypes'

/**
 * Created at: 06/10/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Responsive shell for {@link BaseChart} with theme styling and fixed height.
 */

/**
 * Wraps Recharts content with fixed height and shared chart CSS variables.
 */
export function BaseChartContainer({
  height,
  className,
  'aria-label': ariaLabel,
  children,
}: BaseChartContainerProps) {
  return (
    <div
      className={joinClassNames('base-chart', className)}
      style={{ ['--base-chart-height' as string]: `${height}px` }}
      role="img"
      aria-label={ariaLabel}
    >
      <div className="base-chart__viewport">{children}</div>
    </div>
  )
}
