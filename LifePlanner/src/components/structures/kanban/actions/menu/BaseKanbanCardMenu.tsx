import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import { createPortal } from 'react-dom'
import { BaseMenuItem } from '@/components/core/menu/BaseMenuItem'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import {
  getBaseMenuFocusableIndexes,
  isBaseMenuItem,
  isBaseMenuSeparator,
  resolveBaseMenuEntryKey,
  resolveBaseMenuInitialFocusIndex,
  resolveBaseMenuNextFocusIndex,
} from '@/shared/utils/components/core/menu/baseMenuHelpers'
import {
  resolveKanbanCardMenuPosition,
  type BaseKanbanCardMenuPoint,
} from '@/shared/utils/components/structures/kanban/actions/baseKanbanCardMenuHelpers'
import type { BaseMenuEntry } from '@/shared/types/app/components/core/menu/BaseMenuTypes'

/**
 * Created at: 11/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Card menu opened from the actions button or the secondary button.
 */

export type BaseKanbanCardMenuProps = {
  readonly 'aria-label'?: string
  readonly open: boolean
  readonly point: BaseKanbanCardMenuPoint | null
  readonly items: readonly BaseMenuEntry[]
  readonly onOpenChange: (open: boolean) => void
  readonly className?: string
}

export function BaseKanbanCardMenu({
  'aria-label': ariaLabel = 'Card actions',
  open,
  point,
  items,
  onOpenChange,
  className,
}: BaseKanbanCardMenuProps) {
  if (!open || point == null || items.length === 0 || typeof document === 'undefined') {
    return null
  }

  return (
    <BaseKanbanCardMenuPanel
      key={`${point.x}:${point.y}:${items.length}`}
      ariaLabel={ariaLabel}
      point={point}
      items={items}
      onOpenChange={onOpenChange}
      className={className}
    />
  )
}

type BaseKanbanCardMenuPanelProps = {
  readonly ariaLabel: string
  readonly point: BaseKanbanCardMenuPoint
  readonly items: readonly BaseMenuEntry[]
  readonly onOpenChange: (open: boolean) => void
  readonly className?: string
}

function BaseKanbanCardMenuPanel({
  ariaLabel,
  point,
  items,
  onOpenChange,
  className,
}: BaseKanbanCardMenuPanelProps) {
  const menuId = useId()
  const menuRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<Map<number, HTMLButtonElement>>(new Map())
  const focusableIndexes = getBaseMenuFocusableIndexes(items)
  const [focusedIndex, setFocusedIndex] = useState(() =>
    resolveBaseMenuInitialFocusIndex(focusableIndexes),
  )

  useLayoutEffect(() => {
    const menu = menuRef.current
    if (!menu) {
      return
    }

    const next = resolveKanbanCardMenuPosition(point, menu.offsetWidth, menu.offsetHeight)
    menu.style.top = `${next.top}px`
    menu.style.left = `${next.left}px`
    if (focusedIndex != null) {
      itemRefs.current.get(focusedIndex)?.focus()
    }
  }, [point, focusedIndex])

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      if (menuRef.current?.contains(event.target as Node)) {
        return
      }

      onOpenChange(false)
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onOpenChange(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [onOpenChange])

  function focusItemAt(index: number | null) {
    setFocusedIndex(index)
  }

  function handleMenuKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      focusItemAt(resolveBaseMenuNextFocusIndex(focusableIndexes, focusedIndex, 'next'))
      return
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault()
      focusItemAt(resolveBaseMenuNextFocusIndex(focusableIndexes, focusedIndex, 'previous'))
      return
    }

    if (event.key === 'Home') {
      event.preventDefault()
      focusItemAt(resolveBaseMenuNextFocusIndex(focusableIndexes, focusedIndex, 'first'))
      return
    }

    if (event.key === 'End') {
      event.preventDefault()
      focusItemAt(resolveBaseMenuNextFocusIndex(focusableIndexes, focusedIndex, 'last'))
    }
  }

  return createPortal(
    <div
      id={menuId}
      ref={menuRef}
      className={joinClassNames('base-menu__panel', 'base-kanban-card-menu', className)}
      style={{ top: point.y, left: point.x }}
      role="menu"
      aria-label={ariaLabel}
      onKeyDown={handleMenuKeyDown}
      onContextMenu={(event) => event.preventDefault()}
    >
      <ul className="base-menu__list" role="presentation">
        {items.map((entry, index) => {
          const key = resolveBaseMenuEntryKey(entry, index)

          if (isBaseMenuSeparator(entry)) {
            return <li key={key} className="base-menu__separator" role="separator" />
          }

          return (
            <li key={key} role="presentation" className="base-menu__row">
              <BaseMenuItem
                item={entry}
                tabIndex={focusedIndex === index ? 0 : -1}
                itemRef={(node) => {
                  if (node) {
                    itemRefs.current.set(index, node)
                  } else {
                    itemRefs.current.delete(index)
                  }
                }}
                onHighlight={() => setFocusedIndex(index)}
                onActivate={() => {
                  if (isBaseMenuItem(entry)) {
                    entry.onSelect?.()
                  }
                  onOpenChange(false)
                }}
              />
            </li>
          )
        })}
      </ul>
    </div>,
    document.body,
  )
}
