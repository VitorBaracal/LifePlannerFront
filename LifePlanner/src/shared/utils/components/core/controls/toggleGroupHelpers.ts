/**
 * Created at: 03/11/2026
 * Author: Vitor Guimarães TI
 * Description: Pure helpers for {@link ToggleGroup} selection and keyboard navigation.
 */

export type ToggleGroupNavDirection = -1 | 1

/**
 * Index of the option matching `value`, or `0` when the value is unknown.
 */
export function resolveToggleGroupActiveIndex<TId extends string>(
  options: readonly { readonly id: TId }[],
  value: TId,
): number {
  const index = options.findIndex((option) => option.id === value)
  return index >= 0 ? index : 0
}

/**
 * Next option id when moving by `direction`, wrapping within the list.
 * Returns `value` when there are no options.
 */
export function resolveToggleGroupAdjacentValue<TId extends string>(
  options: readonly { readonly id: TId }[],
  value: TId,
  direction: ToggleGroupNavDirection,
): TId {
  if (options.length === 0) {
    return value
  }

  const activeIndex = resolveToggleGroupActiveIndex(options, value)
  const nextIndex = (activeIndex + direction + options.length) % options.length
  return options[nextIndex]!.id
}

/**
 * First or last option id. Returns `value` when there are no options.
 */
export function resolveToggleGroupEdgeValue<TId extends string>(
  options: readonly { readonly id: TId }[],
  value: TId,
  edge: 'start' | 'end',
): TId {
  if (options.length === 0) {
    return value
  }

  return edge === 'start' ? options[0]!.id : options[options.length - 1]!.id
}
