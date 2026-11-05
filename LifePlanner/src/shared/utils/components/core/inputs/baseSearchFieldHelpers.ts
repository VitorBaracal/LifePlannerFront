import type { ChangeEvent } from 'react'
import type { BaseTextFieldSize } from '@/components/core/inputs/BaseTextField'

/**
 * Created at: 03/11/2026
 * Author: Vitor Guimarães TI
 * Description: Pure helpers for {@link BaseSearchField} clear visibility and synthetic clear events.
 */

const BASE_SEARCH_FIELD_ICON_SIZE: Record<BaseTextFieldSize, number> = {
  sm: 16,
  md: 18,
  lg: 18,
}

/**
 * Whether the clear control should render for the current search value.
 */
export function resolveBaseSearchFieldShowClear(
  value: string | undefined,
  disabled = false,
): boolean {
  if (disabled) {
    return false
  }

  return Boolean(value && value.length > 0)
}

/**
 * Resolves the decorative leading search icon size for a field size.
 */
export function resolveBaseSearchFieldIconSize(size: BaseTextFieldSize): number {
  return BASE_SEARCH_FIELD_ICON_SIZE[size]
}

/**
 * Builds a minimal change event with an empty value for clear wiring.
 */
export function createBaseSearchFieldClearChangeEvent(): ChangeEvent<HTMLInputElement> {
  const target = { value: '' } as HTMLInputElement

  return {
    target,
    currentTarget: target,
  } as ChangeEvent<HTMLInputElement>
}
