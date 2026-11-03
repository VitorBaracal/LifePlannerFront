/**
 * Created at: 18/09/2026
 * Author: Vitor Guimarães TI
 * Description: Helpers for {@link BaseDropdown} trigger labels, selection state, size classes, and search filtering.
 */

import type { ReactNode } from 'react'
import type { BaseDropdownSize } from '@/components/core/dropdowns/BaseDropdown'

export type BaseDropdownSelectionMode = 'single' | 'multiple'

export type BaseDropdownTriggerMode = 'select' | 'fixed'

export type BaseDropdownOptionLike<TId extends string = string> = {
  readonly id: TId
  readonly label: string
  readonly icon?: ReactNode
}

export type BaseDropdownTriggerLike = {
  readonly label?: string
  readonly icon?: ReactNode
}

const BASE_DROPDOWN_SIZE_CLASS: Record<BaseDropdownSize, string> = {
  sm: 'base-dropdown--sm',
  md: 'base-dropdown--md',
  lg: 'base-dropdown--lg',
}

/**
 * Resolves the root size modifier class for {@link BaseDropdown}.
 */
export function resolveBaseDropdownSizeClass(size: BaseDropdownSize): string {
  return BASE_DROPDOWN_SIZE_CLASS[size]
}

/**
 * Builds a set of selected option ids for single or multiple dropdown modes.
 */
export function getBaseDropdownSelectedIds<TId extends string>(
  selectionMode: BaseDropdownSelectionMode | undefined,
  value: TId | null | readonly TId[],
): ReadonlySet<TId> {
  if (selectionMode === 'multiple') {
    return new Set(value as readonly TId[])
  }

  return value == null ? new Set() : new Set([value as TId])
}

/**
 * Resolves the trigger label for the current dropdown selection.
 */
export function resolveBaseDropdownTriggerLabel<TId extends string>(
  triggerMode: BaseDropdownTriggerMode | undefined,
  selectionMode: BaseDropdownSelectionMode | undefined,
  selectedOptions: readonly BaseDropdownOptionLike<TId>[],
  placeholder: string,
  trigger?: BaseDropdownTriggerLike,
): string {
  if (triggerMode === 'fixed') {
    return trigger?.label ?? placeholder
  }

  if (selectionMode === 'multiple') {
    return selectedOptions.length > 0
      ? selectedOptions.map((option) => option.label).join(', ')
      : placeholder
  }

  return selectedOptions[0]?.label ?? placeholder
}

/**
 * Resolves the trigger icon for the current dropdown selection.
 */
export function resolveBaseDropdownTriggerIcon<TId extends string>(
  selectedOptions: readonly BaseDropdownOptionLike<TId>[],
  trigger?: BaseDropdownTriggerLike,
  showTriggerIcon = true,
): ReactNode | undefined {
  if (trigger?.icon) {
    return trigger.icon
  }

  if (showTriggerIcon === false) {
    return undefined
  }

  return selectedOptions[0]?.icon
}

/**
 * Filters dropdown options by a case-insensitive search query.
 */
export function filterBaseDropdownOptions<T extends { readonly label: string }>(
  options: readonly T[],
  searchQuery: string,
): readonly T[] {
  const query = searchQuery.trim().toLowerCase()

  if (!query) {
    return options
  }

  return options.filter((option) => option.label.toLowerCase().includes(query))
}

/**
 * Resolves the next multiple-selection value after toggling one option.
 */
export function resolveBaseDropdownMultipleSelection<TId extends string>(
  currentValue: readonly TId[],
  optionId: TId,
  minSelection: number,
): readonly TId[] | null {
  const isSelected = currentValue.includes(optionId)

  if (isSelected && currentValue.length <= minSelection) {
    return null
  }

  return isSelected
    ? currentValue.filter((id) => id !== optionId)
    : [...currentValue, optionId]
}
