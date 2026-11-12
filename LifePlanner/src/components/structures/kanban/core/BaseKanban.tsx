import { useState, type DragEvent } from 'react'
import { BaseKanbanCardMenu } from '@/components/structures/kanban/actions/menu/BaseKanbanCardMenu'
import { useBaseKanbanDrag } from '@/components/structures/kanban/actions/drag/useBaseKanbanDrag'
import { BaseKanbanCardShell } from '@/components/structures/kanban/layout/card/BaseKanbanCardShell'
import { BaseKanbanColumnView } from '@/components/structures/kanban/layout/column/BaseKanbanColumnView'
import { BaseKanbanFrame } from '@/components/structures/kanban/layout/frame/BaseKanbanFrame'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import type { BaseMenuEntry } from '@/shared/types/app/components/core/menu/BaseMenuTypes'
import type { BaseKanbanCardMenuPoint } from '@/shared/utils/components/structures/kanban/actions/baseKanbanCardMenuHelpers'
import type {
  BaseKanbanColumnChange,
  BaseKanbanProps,
} from '@/shared/types/app/components/structures/kanban/BaseKanbanTypes'
import {
  buildKanbanCardMenuEntries,
  canDropKanbanCard,
  filterRowsForKanbanColumn,
  isKanbanColumnAtLimit,
  resolveNextKanbanColumn,
} from '@/shared/utils/components/structures/kanban/baseKanbanHelpers'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Status-column board. A card changes column when its field changes.
 */

type KanbanMenuState = {
  readonly rowId: string
  readonly point: BaseKanbanCardMenuPoint
  readonly items: readonly BaseMenuEntry[]
}

/**
 * Renders one column per field value. Standalone, or as the DataView `kanban` body.
 * DataView must not paginate this structure. The feature owns the card body and the PUT.
 */
export function BaseKanban<TRow>({
  'aria-label': ariaLabel = 'Kanban',
  field,
  isLoading = false,
  data,
  columns,
  renderCard,
  cardActions,
  getColumnId,
  getRowId,
  onMove,
  onCreate,
  className,
}: BaseKanbanProps<TRow>) {
  const drag = useBaseKanbanDrag()
  const dictionary = useAppDictionary()
  const [menu, setMenu] = useState<KanbanMenuState | null>(null)
  const columnCounts = Object.fromEntries(
    columns.map((column) => [column.id, filterRowsForKanbanColumn(data, column, getColumnId).length]),
  )
  const draggedRow = drag.draggingRowId
    ? data.find((row) => getRowId(row) === drag.draggingRowId)
    : undefined

  function emitMove(row: TRow, toColumnId: string, source: BaseKanbanColumnChange<TRow>['source']) {
    if (!onMove) {
      return
    }

    const fromColumnId = getColumnId(row)
    const destination = columns.find((column) => column.id === toColumnId)
    const destinationFull = isKanbanColumnAtLimit(
      columnCounts[toColumnId] ?? 0,
      destination?.limit,
    )
    if (fromColumnId === toColumnId || destinationFull) {
      return
    }

    onMove({
      row,
      rowId: getRowId(row),
      field,
      fromColumnId,
      toColumnId,
      source,
    })
  }

  function cardItems(row: TRow, columnId: string): readonly BaseMenuEntry[] {
    const rowId = getRowId(row)
    return buildKanbanCardMenuEntries({
      columns,
      columnCounts,
      currentColumnId: columnId,
      actions: cardActions?.({ row, rowId, columnId }) ?? [],
      onMoveTo: onMove ? (toColumnId) => emitMove(row, toColumnId, 'menu') : undefined,
      formatMoveLabel: (label) => dictionary(EnumAppDictionary.structures.KANBAN_MOVE_TO, { label }),
    })
  }

  function openMenu(rowId: string, point: BaseKanbanCardMenuPoint, items: readonly BaseMenuEntry[]) {
    if (items.length === 0) {
      return
    }

    setMenu({ rowId, point, items })
  }

  return (
    <BaseKanbanFrame aria-label={ariaLabel} isLoading={isLoading} className={className}>
      {columns.map((column) => {
        const rows = filterRowsForKanbanColumn(data, column, getColumnId)
        const fromColumnId = draggedRow ? getColumnId(draggedRow) : null
        const dropAllowed =
          fromColumnId != null && canDropKanbanCard(fromColumnId, column.id, rows.length, column.limit)
        const isDropTarget = drag.dropColumnId === column.id && drag.draggingRowId != null
        const nextColumn = resolveNextKanbanColumn(columns, column.id)
        const nextAtLimit =
          nextColumn != null &&
          isKanbanColumnAtLimit(columnCounts[nextColumn.id] ?? 0, nextColumn.limit)

        return (
          <BaseKanbanColumnView
            key={column.id}
            column={column}
            count={rows.length}
            isDrop={isDropTarget && dropAllowed}
            isDropBlocked={isDropTarget && !dropAllowed}
            isLoading={isLoading}
            showEmpty={!isLoading && rows.length === 0}
            onCreate={onCreate ? () => onCreate({ field, columnId: column.id }) : undefined}
            onDragEnter={() => drag.enter(column.id)}
            onDragOver={(event) => {
              const rowId = drag.dragRowId.current
              const row = rowId ? data.find((entry) => getRowId(entry) === rowId) : undefined
              const allowed = Boolean(
                onMove &&
                  row &&
                  canDropKanbanCard(getColumnId(row), column.id, rows.length, column.limit),
              )
              if (!allowed) {
                if (rowId) {
                  event.dataTransfer.dropEffect = 'none'
                }
                return
              }
              event.preventDefault()
              event.dataTransfer.dropEffect = 'move'
            }}
            onDrop={(event) => {
              event.preventDefault()
              const rowId = drag.dragRowId.current || event.dataTransfer.getData('text/plain')
              const row = data.find((entry) => getRowId(entry) === rowId)
              drag.clear()
              if (row && onMove && canDropKanbanCard(getColumnId(row), column.id, rows.length, column.limit)) {
                onMove({
                  row,
                  rowId,
                  field,
                  fromColumnId: getColumnId(row),
                  toColumnId: column.id,
                  source: 'drag',
                })
              }
            }}
          >
            {rows.map((row) => {
              const rowId = getRowId(row)
              const items = cardItems(row, column.id)

              return (
                <BaseKanbanCardShell
                  key={rowId}
                  draggable={onMove != null && !isLoading}
                  dragging={drag.draggingRowId === rowId}
                  moveDisabled={nextColumn == null || nextAtLimit}
                  showMove={onMove != null}
                  showMenu={items.length > 0}
                  onDragStart={(event: DragEvent<HTMLElement>) => {
                    drag.start(rowId)
                    event.dataTransfer.setData('text/plain', rowId)
                    event.dataTransfer.effectAllowed = 'move'
                  }}
                  onDragEnd={drag.clear}
                  onMove={
                    onMove && nextColumn ? () => emitMove(row, nextColumn.id, 'next') : undefined
                  }
                  onOpenMenu={(point) => openMenu(rowId, point, items)}
                  onToggleMenu={(point) => {
                    if (menu?.rowId === rowId) {
                      setMenu(null)
                      return
                    }
                    openMenu(rowId, point, items)
                  }}
                >
                  {renderCard({ row, rowId, columnId: column.id })}
                </BaseKanbanCardShell>
              )
            })}
          </BaseKanbanColumnView>
        )
      })}
      <BaseKanbanCardMenu
        open={menu != null}
        point={menu?.point ?? null}
        items={menu?.items ?? []}
        onOpenChange={(open) => {
          if (!open) {
            setMenu(null)
          }
        }}
      />
    </BaseKanbanFrame>
  )
}
