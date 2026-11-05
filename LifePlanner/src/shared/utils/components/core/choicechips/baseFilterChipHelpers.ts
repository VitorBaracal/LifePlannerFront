/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Pure helpers for {@link BaseFilterChip} label/value resolution and remove a11y.
 */

/**
 * Resolves the bold detail segment: `value` wins over `detail`.
 */
export function resolveBaseFilterChipDetail(
  value?: string,
  detail?: string,
): string | undefined {
  if (value != null && value !== '') {
    return value
  }

  if (detail != null && detail !== '') {
    return detail
  }

  return undefined
}

export type ResolveBaseFilterChipRemoveAriaLabelOptions = {
  readonly label?: string
  readonly removeAriaLabel?: string
}

/**
 * Resolves the remove button `aria-label` for a filter chip.
 */
export function resolveBaseFilterChipRemoveAriaLabel({
  label,
  removeAriaLabel,
}: ResolveBaseFilterChipRemoveAriaLabelOptions): string {
  if (removeAriaLabel != null && removeAriaLabel !== '') {
    return removeAriaLabel
  }

  const trimmedLabel = label?.trim()

  if (trimmedLabel) {
    return `Remove filter ${trimmedLabel}`
  }

  return 'Remove filter'
}
