import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type {
  BaseMenuAlign,
  BaseMenuEntry,
  BaseMenuItem,
  BaseMenuPlacement,
  BaseMenuSeparator,
} from '@/shared/types/app/components/core/menu/BaseMenuTypes'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Pure entry guards, focus navigation, and class helpers for {@link BaseMenu}.
 */

/**
 * Returns whether an entry is a separator divider.
 */
export function isBaseMenuSeparator(
  entry: BaseMenuEntry,
): entry is BaseMenuSeparator {
  return (entry as BaseMenuSeparator).type === 'separator'
}

/**
 * Returns whether an entry is an actionable menu item.
 */
export function isBaseMenuItem(entry: BaseMenuEntry): entry is BaseMenuItem {
  return !isBaseMenuSeparator(entry)
}

/**
 * Collects indexes of enabled (non-separator, non-disabled) items for roving tabindex.
 */
export function getBaseMenuFocusableIndexes(
  entries: readonly BaseMenuEntry[],
): readonly number[] {
  const indexes: number[] = []

  for (let index = 0; index < entries.length; index += 1) {
    const entry = entries[index]

    if (isBaseMenuItem(entry) && !entry.disabled) {
      indexes.push(index)
    }
  }

  return indexes
}

export type BaseMenuFocusDirection = 'next' | 'previous' | 'first' | 'last'

/**
 * Resolves the next focusable entry index for Arrow / Home / End navigation.
 * Returns `null` when there are no focusable items.
 */
export function resolveBaseMenuNextFocusIndex(
  focusableIndexes: readonly number[],
  currentIndex: number | null,
  direction: BaseMenuFocusDirection,
): number | null {
  if (focusableIndexes.length === 0) {
    return null
  }

  if (direction === 'first') {
    return focusableIndexes[0] ?? null
  }

  if (direction === 'last') {
    return focusableIndexes[focusableIndexes.length - 1] ?? null
  }

  const position =
    currentIndex == null ? -1 : focusableIndexes.indexOf(currentIndex)

  if (direction === 'next') {
    if (position < 0 || position >= focusableIndexes.length - 1) {
      return focusableIndexes[0] ?? null
    }

    return focusableIndexes[position + 1] ?? null
  }

  if (position <= 0) {
    return focusableIndexes[focusableIndexes.length - 1] ?? null
  }

  return focusableIndexes[position - 1] ?? null
}

/**
 * Resolves which entry index should receive initial focus when the menu opens.
 */
export function resolveBaseMenuInitialFocusIndex(
  focusableIndexes: readonly number[],
): number | null {
  return focusableIndexes[0] ?? null
}

export type ResolveBaseMenuRootClassNamesOptions = {
  readonly open: boolean
  readonly disabled?: boolean
  readonly className?: string
}

/**
 * Builds the root class list for {@link BaseMenu}.
 */
export function resolveBaseMenuRootClassNames({
  open,
  disabled = false,
  className,
}: ResolveBaseMenuRootClassNamesOptions): string {
  return joinClassNames(
    'base-menu',
    open && 'base-menu--open',
    disabled && 'base-menu--disabled',
    className,
  )
}

export type ResolveBaseMenuPanelClassNamesOptions = {
  readonly placement: BaseMenuPlacement
  readonly align: BaseMenuAlign
  readonly className?: string
}

/**
 * Builds the panel class list (placement + align modifiers).
 */
export function resolveBaseMenuPanelClassNames({
  placement,
  align,
  className,
}: ResolveBaseMenuPanelClassNamesOptions): string {
  return joinClassNames(
    'base-menu__panel',
    `base-menu__panel--placement-${placement}`,
    `base-menu__panel--align-${align}`,
    className,
  )
}

export type ResolveBaseMenuItemClassNamesOptions = {
  readonly danger?: boolean
  readonly disabled?: boolean
  readonly className?: string
}

/**
 * Builds the menuitem button class list.
 */
export function resolveBaseMenuItemClassNames({
  danger = false,
  disabled = false,
  className,
}: ResolveBaseMenuItemClassNamesOptions): string {
  return joinClassNames(
    'base-menu__item',
    danger && 'base-menu__item--danger',
    disabled && 'base-menu__item--disabled',
    className,
  )
}

/**
 * Stable React key for a menu entry (item id or separator id / index fallback).
 */
export function resolveBaseMenuEntryKey(
  entry: BaseMenuEntry,
  index: number,
): string {
  if (isBaseMenuSeparator(entry)) {
    return entry.id ?? `separator-${index}`
  }

  return entry.id
}
