import { useId, useRef, type KeyboardEvent } from 'react'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import {
  resolveBaseTabsAdjacentValue,
  resolveBaseTabsEdgeValue,
  resolveBaseTabsPanelDomId,
  resolveBaseTabsTabDomId,
} from '@/shared/utils/components/core/tabs/baseTabsHelpers'
import { BaseTabsContext } from '@/components/core/tabs/BaseTabsContext'
import type {
  BaseTabsContextValue,
  BaseTabsProps,
} from '@/shared/types/app/components/core/tabs/BaseTabsTypes'

export type {
  BaseTabItem,
  BaseTabPanelProps,
  BaseTabsProps,
} from '@/shared/types/app/components/core/tabs/BaseTabsTypes'

export { BaseTabPanel } from '@/components/core/tabs/BaseTabPanel'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Horizontal tab list with underline indicator (LifePlanner.html
 * `.tabs` / `.tab`). Controlled selection, APG `tablist`/`tab` roles, and
 * arrow-key navigation matching {@link ToggleGroup} patterns. Optional panels
 * via render prop or nested {@link BaseTabPanel}.
 */
export function BaseTabs<TId extends string>({
  tabs,
  value,
  onChange,
  className,
  'aria-label': ariaLabel = 'Tabs',
  children,
}: BaseTabsProps<TId>) {
  const idPrefix = useId()
  const tabRefs = useRef(new Map<TId, HTMLButtonElement>())

  const contextValue: BaseTabsContextValue = {
    value,
    idPrefix,
  }

  function selectValue(nextValue: TId) {
    const nextTab = tabs.find((tab) => tab.id === nextValue)

    if (nextTab == null || nextTab.disabled) {
      return
    }

    if (nextValue !== value) {
      onChange(nextValue)
    }

    tabRefs.current.get(nextValue)?.focus()
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    let nextValue: TId | undefined

    switch (event.key) {
      case 'ArrowRight':
        nextValue = resolveBaseTabsAdjacentValue(tabs, value, 1)
        break
      case 'ArrowLeft':
        nextValue = resolveBaseTabsAdjacentValue(tabs, value, -1)
        break
      case 'Home':
        nextValue = resolveBaseTabsEdgeValue(tabs, value, 'start')
        break
      case 'End':
        nextValue = resolveBaseTabsEdgeValue(tabs, value, 'end')
        break
      default:
        return
    }

    event.preventDefault()
    selectValue(nextValue)
  }

  const panels =
    typeof children === 'function' ? children(value) : children

  return (
    <BaseTabsContext.Provider value={contextValue}>
      <div className={joinClassNames('base-tabs', className)}>
        <div
          className="base-tabs__list"
          role="tablist"
          aria-label={ariaLabel}
        >
          {tabs.map((tab) => {
            const isSelected = tab.id === value
            const isDisabled = tab.disabled === true
            const hasIcon = tab.icon != null
            const tabDomId = resolveBaseTabsTabDomId(idPrefix, tab.id)
            const panelDomId = resolveBaseTabsPanelDomId(idPrefix, tab.id)

            return (
              <button
                key={tab.id}
                ref={(node) => {
                  if (node) {
                    tabRefs.current.set(tab.id, node)
                  } else {
                    tabRefs.current.delete(tab.id)
                  }
                }}
                type="button"
                role="tab"
                id={tabDomId}
                aria-selected={isSelected}
                aria-controls={panelDomId}
                aria-disabled={isDisabled || undefined}
                disabled={isDisabled}
                tabIndex={isSelected ? 0 : -1}
                className={joinClassNames(
                  'base-tabs__tab',
                  isSelected && 'base-tabs__tab--selected',
                  isDisabled && 'base-tabs__tab--disabled',
                )}
                onClick={() => {
                  selectValue(tab.id)
                }}
                onKeyDown={handleTabKeyDown}
              >
                {hasIcon ? (
                  <span className="base-tabs__icon" aria-hidden="true">
                    {tab.icon}
                  </span>
                ) : null}
                <span className="base-tabs__label">{tab.label}</span>
              </button>
            )
          })}
        </div>

        {panels != null ? (
          <div className="base-tabs__panels">{panels}</div>
        ) : null}
      </div>
    </BaseTabsContext.Provider>
  )
}
