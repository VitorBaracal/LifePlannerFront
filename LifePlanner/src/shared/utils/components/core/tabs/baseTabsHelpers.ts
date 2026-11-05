/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Pure helpers for {@link BaseTabs} keyboard navigation, DOM ids,
 * and panel visibility (LifePlanner.html tabs / APG automatic selection).
 */

export type BaseTabsNavDirection = -1 | 1

export type BaseTabsNavItem<TId extends string = string> = {
  readonly id: TId
  readonly disabled?: boolean
}

/**
 * Builds the DOM id for a tab button from the React `useId` prefix and tab id.
 */
export function resolveBaseTabsTabDomId(idPrefix: string, tabId: string): string {
  return `${idPrefix}-tab-${tabId}`
}

/**
 * Builds the DOM id for a tab panel linked via `aria-controls` / `aria-labelledby`.
 */
export function resolveBaseTabsPanelDomId(
  idPrefix: string,
  tabId: string,
): string {
  return `${idPrefix}-panel-${tabId}`
}

/**
 * Enabled (non-disabled) tabs only. Used for arrow / Home / End navigation.
 */
export function resolveBaseTabsEnabledTabs<TId extends string>(
  tabs: readonly BaseTabsNavItem<TId>[],
): readonly BaseTabsNavItem<TId>[] {
  return tabs.filter((tab) => !tab.disabled)
}

/**
 * Index of `value` within `tabs`, or `0` when unknown / empty.
 */
export function resolveBaseTabsActiveIndex<TId extends string>(
  tabs: readonly BaseTabsNavItem<TId>[],
  value: TId,
): number {
  const index = tabs.findIndex((tab) => tab.id === value)
  return index >= 0 ? index : 0
}

/**
 * Next enabled tab id when moving by `direction`, wrapping within enabled tabs.
 * Returns `value` when there are no enabled tabs.
 */
export function resolveBaseTabsAdjacentValue<TId extends string>(
  tabs: readonly BaseTabsNavItem<TId>[],
  value: TId,
  direction: BaseTabsNavDirection,
): TId {
  const enabled = resolveBaseTabsEnabledTabs(tabs)

  if (enabled.length === 0) {
    return value
  }

  const activeIndex = resolveBaseTabsActiveIndex(enabled, value)
  const nextIndex = (activeIndex + direction + enabled.length) % enabled.length
  return enabled[nextIndex]!.id
}

/**
 * First or last enabled tab id. Returns `value` when there are no enabled tabs.
 */
export function resolveBaseTabsEdgeValue<TId extends string>(
  tabs: readonly BaseTabsNavItem<TId>[],
  value: TId,
  edge: 'start' | 'end',
): TId {
  const enabled = resolveBaseTabsEnabledTabs(tabs)

  if (enabled.length === 0) {
    return value
  }

  return edge === 'start' ? enabled[0]!.id : enabled[enabled.length - 1]!.id
}

/**
 * True when the panel for `tabId` should be visible.
 */
export function resolveBaseTabsPanelHidden(
  activeValue: string,
  tabId: string,
): boolean {
  return activeValue !== tabId
}
