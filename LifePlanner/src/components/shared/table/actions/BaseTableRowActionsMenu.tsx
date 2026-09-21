import { useEffect, useId, useRef } from 'react'
import { MoreHorizontal } from 'lucide-react'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { BaseTableRowAction } from '@/shared/types/app/components/shared/table/actions/BaseTableRowActionsTypes'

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
  const menuId = useId()
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen) {
      return
    }

    function handlePointerDown(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        onOpenChange(false)
      }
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

  return (
    <div
      ref={containerRef}
      className={joinClassNames(
        'base-table-row-actions',
        isOpen && 'base-table-row-actions--open',
        className,
      )}
    >
      <button
        type="button"
        className={joinClassNames(
          'base-icon-button',
          'base-table-row-actions__trigger',
        )}
        aria-label="Row actions"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={handleToggleMenu}
      >
        <MoreHorizontal size={18} strokeWidth={2} aria-hidden="true" />
      </button>

      {isOpen ? (
        <div
          id={menuId}
          className="base-table-row-actions__menu"
          role="menu"
          aria-label="Row actions"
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
                    <span className="base-table-row-actions__option-icon" aria-hidden="true">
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
        </div>
      ) : null}
    </div>
  )
}
