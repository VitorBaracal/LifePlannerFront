import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { BaseKanbanProps } from '@/shared/types/app/components/structures/kanban/BaseKanbanTypes'
import {
  filterRowsForKanbanColumn,
  isKanbanColumnAtLimit,
} from '@/shared/utils/components/structures/kanban/baseKanbanHelpers'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Status-column board. A card changes column when its state changes.
 */

/**
 * Renders one column per status. Standalone, or as the DataView `kanban` body.
 * DataView must not paginate this structure.
 */
export function BaseKanban<TRow>({
  data,
  columns,
  getColumnId,
  getRowId,
  renderCard,
  onMove,
  className,
  'aria-label': ariaLabel = 'Kanban',
}: BaseKanbanProps<TRow>) {
  return (
    <div className={joinClassNames('base-kanban', className)} role="list" aria-label={ariaLabel}>
      {columns.map((column) => {
        const rows = filterRowsForKanbanColumn(data, column, getColumnId)
        const atLimit = isKanbanColumnAtLimit(rows.length, column.limit)

        return (
          <section
            key={column.id}
            className="base-kanban__column"
            role="listitem"
            aria-label={column.label}
            onDragOver={(event) => {
              if (!onMove || atLimit) {
                return
              }
              event.preventDefault()
            }}
            onDrop={(event) => {
              if (!onMove || atLimit) {
                return
              }
              event.preventDefault()
              const rowId = event.dataTransfer.getData('text/plain')
              const row = data.find((entry) => getRowId(entry) === rowId)
              if (row && getColumnId(row) !== column.id) {
                onMove(row, column.id)
              }
            }}
          >
            <header className="base-kanban__column-header">
              <span>{column.label}</span>
              <span className="base-kanban__count">
                {rows.length}
                {column.limit != null ? `/${column.limit}` : ''}
              </span>
            </header>
            <div className="base-kanban__cards">
              {rows.map((row) => {
                const rowId = getRowId(row)

                return (
                  <article
                    key={rowId}
                    className="base-kanban__card"
                    draggable={onMove != null}
                    onDragStart={(event) => {
                      event.dataTransfer.setData('text/plain', rowId)
                      event.dataTransfer.effectAllowed = 'move'
                    }}
                  >
                    {renderCard({ row, rowId })}
                    {onMove ? (
                      <label className="base-kanban__move">
                        Move
                        <select
                          value={column.id}
                          aria-label={`Move ${rowId}`}
                          onChange={(event) => {
                            const nextId = event.target.value
                            if (nextId !== column.id) {
                              onMove(row, nextId)
                            }
                          }}
                        >
                          {columns.map((option) => (
                            <option key={option.id} value={option.id}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      </label>
                    ) : null}
                  </article>
                )
              })}
            </div>
          </section>
        )
      })}
    </div>
  )
}
