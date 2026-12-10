/**
 * Created at: 09/12/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Resolves how many applied-filter chips fit before an overflow summary chip.
 */

export type ResolveVisibleAppliedFilterCountOptions = {
  readonly availableWidth: number
  readonly chipWidths: readonly number[]
  readonly overflowWidth: number
  readonly gap: number
}

/**
 * Returns how many leading chips fit fully. When some remain hidden, reserves space for the overflow chip.
 */
export function resolveVisibleAppliedFilterCount({
  availableWidth,
  chipWidths,
  overflowWidth,
  gap,
}: ResolveVisibleAppliedFilterCountOptions): number {
  if (chipWidths.length === 0 || availableWidth <= 0) {
    return 0
  }

  let used = 0
  let visible = 0

  for (let index = 0; index < chipWidths.length; index += 1) {
    const width = chipWidths[index] ?? 0
    const nextUsed = used + (visible > 0 ? gap : 0) + width
    const remainingAfter = chipWidths.length - index - 1
    const needsOverflow = remainingAfter > 0
    const totalIfTaken = needsOverflow
      ? nextUsed + gap + overflowWidth
      : nextUsed

    if (totalIfTaken <= availableWidth) {
      used = nextUsed
      visible += 1
      continue
    }

    break
  }

  if (visible === 0 && chipWidths.length > 0 && overflowWidth <= availableWidth) {
    return 0
  }

  return visible
}
