import type { BaseChartDonutSlice } from '@/shared/types/app/components/structures/charts/core/BaseChartTypes'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Pure helpers for the {@link EnumBaseChartType.DONUT} view: total and share of each slice.
 */

export const BASE_CHART_DONUT_MAX_SLICES = 6

export type BaseChartDonutShare = BaseChartDonutSlice & {
  readonly percent: number
}

/**
 * Sum of the slice values. Negative values count as zero.
 */
export function resolveBaseChartDonutTotal(slices: readonly BaseChartDonutSlice[]): number {
  return slices.reduce((total, slice) => total + Math.max(0, slice.value), 0)
}

/**
 * Each slice with its whole-number percent of the total. Keeps at most {@link BASE_CHART_DONUT_MAX_SLICES}.
 */
export function resolveBaseChartDonutShares(
  slices: readonly BaseChartDonutSlice[],
): readonly BaseChartDonutShare[] {
  const kept = slices.slice(0, BASE_CHART_DONUT_MAX_SLICES)
  const total = resolveBaseChartDonutTotal(kept)

  return kept.map((slice) => ({
    ...slice,
    percent: total === 0 ? 0 : Math.round((Math.max(0, slice.value) / total) * 100),
  }))
}
