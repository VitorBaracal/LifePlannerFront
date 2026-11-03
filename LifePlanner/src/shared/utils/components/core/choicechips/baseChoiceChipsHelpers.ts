/**
 * Created at: 03/11/2026
 * Author: Vitor Guimarães TI
 * Description: Pure helpers for {@link BaseChoiceChips} selection and keyboard navigation.
 */

export type BaseChoiceChipsNavDirection = -1 | 1

/**
 * Index of the option matching `value`, or `0` when the value is null/unknown.
 */
export function resolveBaseChoiceChipsActiveIndex<TId extends string>(
  options: readonly { readonly id: TId }[],
  value: TId | null,
): number {
  if (value == null) {
    return 0
  }

  const index = options.findIndex((option) => option.id === value)
  return index >= 0 ? index : 0
}

/**
 * Next option id when moving by `direction`, wrapping within the list.
 * Returns `value` when there are no options (may still be `null`).
 */
export function resolveBaseChoiceChipsAdjacentValue<TId extends string>(
  options: readonly { readonly id: TId }[],
  value: TId | null,
  direction: BaseChoiceChipsNavDirection,
): TId | null {
  if (options.length === 0) {
    return value
  }

  const activeIndex = resolveBaseChoiceChipsActiveIndex(options, value)
  const nextIndex = (activeIndex + direction + options.length) % options.length
  return options[nextIndex]!.id
}

/**
 * First or last option id. Returns `value` when there are no options.
 */
export function resolveBaseChoiceChipsEdgeValue<TId extends string>(
  options: readonly { readonly id: TId }[],
  value: TId | null,
  edge: 'start' | 'end',
): TId | null {
  if (options.length === 0) {
    return value
  }

  return edge === 'start' ? options[0]!.id : options[options.length - 1]!.id
}
