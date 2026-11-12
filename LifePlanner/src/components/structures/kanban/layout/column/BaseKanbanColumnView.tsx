import type { DragEvent, ReactNode } from 'react'
import { Plus } from 'lucide-react'
import { BaseButton } from '@/components/core/buttons/BaseButton'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { BaseKanbanColumn } from '@/shared/types/app/components/structures/kanban/BaseKanbanTypes'

/**
 * Created at: 11/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: One kanban column: status header, card stack, empty copy, and optional New.
 */

export type BaseKanbanColumnViewProps = {
  readonly column: BaseKanbanColumn
  readonly count: number
  readonly isDrop: boolean
  readonly isDropBlocked: boolean
  readonly isLoading: boolean
  readonly showEmpty: boolean
  readonly children: ReactNode
  readonly onCreate?: () => void
  readonly onDragEnter: () => void
  readonly onDragOver: (event: DragEvent<HTMLElement>) => void
  readonly onDrop: (event: DragEvent<HTMLElement>) => void
}

export function BaseKanbanColumnView({
  column,
  count,
  isDrop,
  isDropBlocked,
  isLoading,
  showEmpty,
  children,
  onCreate,
  onDragEnter,
  onDragOver,
  onDrop,
}: BaseKanbanColumnViewProps) {
  const dictionary = useAppDictionary()

  return (
    <section
      className={joinClassNames(
        'base-kanban__column',
        isDrop && 'base-kanban__column--drop',
        isDropBlocked && 'base-kanban__column--drop-blocked',
      )}
      role="listitem"
      aria-label={column.label}
      onDragEnter={onDragEnter}
      onDragOver={onDragOver}
      onDrop={onDrop}
    >
      <header className="base-kanban__column-header">
        <span className="base-kanban__status">
          {column.icon != null ? (
            <span className="base-kanban__status-icon" aria-hidden="true">
              {column.icon}
            </span>
          ) : null}
          <span>{column.label}</span>
        </span>
        <span className="base-kanban__count">
          {count}
          {column.limit != null ? `/${column.limit}` : ''}
        </span>
      </header>
      <div className="base-kanban__cards">
        {isLoading && count === 0 ? <p className="base-kanban__loading">{dictionary(EnumAppDictionary.structures.KANBAN_LOADING)}</p> : null}
        {showEmpty ? <p className="base-kanban__empty">{dictionary(EnumAppDictionary.structures.KANBAN_EMPTY)}</p> : null}
        {children}
      </div>
      {onCreate ? (
        <BaseButton type="button" variant="ghost" size="sm" onClick={onCreate}>
          <Plus size={16} strokeWidth={2} aria-hidden="true" />
          {dictionary(EnumAppDictionary.structures.KANBAN_NEW)}
        </BaseButton>
      ) : null}
    </section>
  )
}
