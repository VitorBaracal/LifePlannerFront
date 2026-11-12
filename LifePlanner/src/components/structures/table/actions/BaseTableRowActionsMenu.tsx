import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { MoreHorizontal } from 'lucide-react'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import {
  resolveBaseTableRowActionsMenuPosition,
  type BaseTableRowActionsMenuPosition,
} from '@/shared/utils/components/structures/table/actions/baseTableRowActionsMenuHelpers'
import type { BaseTableRowAction } from '@/shared/types/app/components/structures/table/actions/BaseTableRowActionsTypes'

/**
 * Created at: 21/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Row action trigger and dropdown menu for {@link BaseTable} action columns.
 */

export type BaseTableRowActionsMenuProps<TRow> = {
  readonly row: TRow
  readonly rowId: string
  readonly items: readonly BaseTableRowAction<TRow>[]
  readonly isOpen: boolean
  readonly onOpenChange: (open: boolean) => void
  readonly className?: string
}

/**
 * Renders the ellipsis trigger and floating action menu for one table row.
 */
export function BaseTableRowActionsMenu<TRow>({
  row,
  rowId,
  items,
  isOpen,
  onOpenChange,
  className,
}: BaseTableRowActionsMenuProps<TRow>) {
  const dictionary = useAppDictionary()
  const menuId = useId()
  const triggerRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const [menuPosition, setMenuPosition] = useState<BaseTableRowActionsMenuPosition | null>(
    null,
  )
  const [isMenuPositioned, setIsMenuPositioned] = useState(false)

  useLayoutEffect(() => {
    if (!isOpen) {
      setMenuPosition(null)
      setIsMenuPositioned(false)
      return
    }

    function updateMenuPosition() {
      const trigger = triggerRef.current
      const menu = menuRef.current

      if (!trigger || !menu) {
        return
      }

      const nextPosition = resolveBaseTableRowActionsMenuPosition(
        trigger.getBoundingClientRect(),
        menu.offsetHeight,
        menu.offsetWidth,
      )

      setMenuPosition(nextPosition)
      setIsMenuPositioned(true)
    }

    updateMenuPosition()

    window.addEventListener('resize', updateMenuPosition)
    window.addEventListener('scroll', updateMenuPosition, true)

    return () => {
      window.removeEventListener('resize', updateMenuPosition)
      window.removeEventListener('scroll', updateMenuPosition, true)
    }
  }, [isOpen, items])

  useEffect(() => {
    if (!isOpen) {
      return
    }

    function handlePointerDown(event: MouseEvent) {
      const target = event.target as Node

      if (triggerRef.current?.contains(target) || menuRef.current?.contains(target)) {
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
  }, [isOpen, onOpenChange])

  function handleToggleMenu() {
    onOpenChange(!isOpen)
  }

  function handleActionClick(action: BaseTableRowAction<TRow>) {
    action.onClick?.({ row, rowId })
    onOpenChange(false)
  }

  const menuNode =
    isOpen && typeof document !== 'undefined'
      ? createPortal(
          <div
            id={menuId}
            ref={menuRef}
            className={joinClassNames(
              'base-table-row-actions__menu',
              menuPosition
                ? `base-table-row-actions__menu--placement-${menuPosition.placement}`
                : undefined,
              isMenuPositioned && 'base-table-row-actions__menu--positioned',
            )}
            style={
              menuPosition
                ? {
                    top: `${menuPosition.top}px`,
                    left: `${menuPosition.left}px`,
                  }
                : undefined
            }
            role="menu"
            aria-label={dictionary(EnumAppDictionary.structures.TABLE_ROW_ACTIONS)}
          >
            <ul className="base-table-row-actions__list">
              {items.map((action) => (
                <li key={action.id} className="base-table-row-actions__item">
                  <button
                    type="button"
                    className="base-table-row-actions__option"
                    role="menuitem"
                    onClick={() => handleActionClick(action)}
                  >
                    {action.icon ? (
                      <span
                        className="base-table-row-actions__option-icon"
                        aria-hidden="true"
                      >
                        {action.icon}
                      </span>
                    ) : null}
                    <span className="base-table-row-actions__option-label">
                      {action.label}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>,
          document.body,
        )
      : null

  return (
    <>
      <div
        className={joinClassNames(
          'base-table-row-actions',
          isOpen && 'base-table-row-actions--open',
          className,
        )}
      >
        <button
          ref={triggerRef}
          type="button"
          className={joinClassNames(
            'base-icon-button',
            'base-table-row-actions__trigger',
          )}
          aria-label={dictionary(EnumAppDictionary.structures.TABLE_ROW_ACTIONS)}
          aria-haspopup="menu"
          aria-expanded={isOpen}
          aria-controls={menuId}
          onClick={handleToggleMenu}
        >
          <MoreHorizontal size={18} strokeWidth={2} aria-hidden="true" />
        </button>
      </div>
      {menuNode}
    </>
  )
}
