import type { DragEvent, MouseEvent, ReactNode } from 'react'
import { MoreHorizontal } from 'lucide-react'
import { BaseButton } from '@/components/core/buttons/BaseButton'
import { BaseIconButton } from '@/components/core/buttons/BaseIconButton'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { BaseKanbanCardMenuPoint } from '@/shared/utils/components/structures/kanban/actions/baseKanbanCardMenuHelpers'

/**
 * Created at: 11/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Card shell. The feature supplies the body. Drag, Move, and the menu stay here.
 */

export type BaseKanbanCardShellProps = {
  readonly draggable: boolean
  readonly dragging: boolean
  readonly moveDisabled: boolean
  readonly showMove: boolean
  readonly showMenu: boolean
  readonly children: ReactNode
  readonly onDragStart: (event: DragEvent<HTMLElement>) => void
  readonly onDragEnd: () => void
  readonly onMove?: () => void
  readonly onOpenMenu: (point: BaseKanbanCardMenuPoint) => void
  readonly onToggleMenu: (point: BaseKanbanCardMenuPoint) => void
}

export function BaseKanbanCardShell({
  draggable,
  dragging,
  moveDisabled,
  showMove,
  showMenu,
  children,
  onDragStart,
  onDragEnd,
  onMove,
  onOpenMenu,
  onToggleMenu,
}: BaseKanbanCardShellProps) {
  const dictionary = useAppDictionary()
  return (
    <article
      className={joinClassNames(
        'base-kanban__card',
        draggable && 'base-kanban__card--draggable',
        dragging && 'base-kanban__card--dragging',
      )}
      draggable={draggable}
      onDragStart={(event) => {
        if ((event.target as HTMLElement).closest('.base-kanban__card-tools')) {
          event.preventDefault()
          return
        }
        onDragStart(event)
      }}
      onDragEnd={onDragEnd}
      onContextMenu={(event) => {
        if (!showMenu) {
          return
        }
        event.preventDefault()
        onOpenMenu({ x: event.clientX, y: event.clientY })
      }}
    >
      <div className="base-kanban__card-body">{children}</div>
      {showMove || showMenu ? (
        <div className="base-kanban__card-tools">
          {showMove ? (
            <BaseButton
              type="button"
              variant="ghost"
              size="sm"
              disabled={moveDisabled}
              onClick={onMove}
            >
              {dictionary(EnumAppDictionary.structures.KANBAN_MOVE)}
            </BaseButton>
          ) : null}
          {showMenu ? (
            <BaseIconButton
              variant="ghost"
              size="sm"
              ariaLabel={dictionary(EnumAppDictionary.structures.KANBAN_CARD_ACTIONS)}
              className="base-kanban__card-menu"
              onClick={(event: MouseEvent<HTMLButtonElement>) => {
                const rect = event.currentTarget.getBoundingClientRect()
                onToggleMenu({ x: rect.left, y: rect.bottom + 4 })
              }}
            >
              <MoreHorizontal size={16} strokeWidth={2} aria-hidden="true" />
            </BaseIconButton>
          ) : null}
        </div>
      ) : null}
    </article>
  )
}
