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
  resolvePointerMenuPosition,
  type BasePointerMenuPoint,
} from '@/shared/utils/components/shared/menu/basePointerMenuHelpers'
import type { BaseMenuEntry } from '@/shared/types/app/components/core/menu/BaseMenuTypes'

/**
 * Created at: 11/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Fixed action menu opened from a pointer, a trigger, or the secondary button.
 */

export type BasePointerMenuProps = {
  readonly 'aria-label'?: string
  readonly open: boolean
  readonly point: BasePointerMenuPoint | null
  readonly items: readonly BaseMenuEntry[]
  readonly onOpenChange: (open: boolean) => void
  readonly className?: string
}

export function BasePointerMenu({
  'aria-label': ariaLabel = 'Actions',
  open,
  point,
  items,
  onOpenChange,
  className,
}: BasePointerMenuProps) {
  if (!open || point == null || items.length === 0 || typeof document === 'undefined') {
    return null
  }

  return (
    <BasePointerMenuPanel
      key={`${point.x}:${point.y}:${items.length}`}
      ariaLabel={ariaLabel}
      point={point}
      items={items}
      onOpenChange={onOpenChange}
      className={className}
    />
  )
}

type BasePointerMenuPanelProps = {
  readonly ariaLabel: string
  readonly point: BasePointerMenuPoint
  readonly items: readonly BaseMenuEntry[]
  readonly onOpenChange: (open: boolean) => void
  readonly className?: string
}

function BasePointerMenuPanel({
  ariaLabel,
  point,
  items,
  onOpenChange,
  className,
}: BasePointerMenuPanelProps) {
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

    const next = resolvePointerMenuPosition(point, menu.offsetWidth, menu.offsetHeight)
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

  function handleMenuKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    const move = (direction: 'next' | 'previous' | 'first' | 'last') => {
      event.preventDefault()
      setFocusedIndex(resolveBaseMenuNextFocusIndex(focusableIndexes, focusedIndex, direction))
    }

    if (event.key === 'ArrowDown') {
      move('next')
      return
    }
    if (event.key === 'ArrowUp') {
      move('previous')
      return
    }
    if (event.key === 'Home') {
      move('first')
      return
    }
    if (event.key === 'End') {
      move('last')
    }
  }

  return createPortal(
    <div
      id={menuId}
      ref={menuRef}
      className={joinClassNames('base-menu__panel', 'base-pointer-menu', className)}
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
