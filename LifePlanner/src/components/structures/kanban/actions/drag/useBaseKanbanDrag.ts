import { useRef, useState } from 'react'

/**
 * Created at: 11/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Drag session for one kanban board. The row id is available before the next render.
 */

export function useBaseKanbanDrag() {
  const dragRowId = useRef<string | null>(null)
  const [draggingRowId, setDraggingRowId] = useState<string | null>(null)
  const [dropColumnId, setDropColumnId] = useState<string | null>(null)

  function start(rowId: string) {
    dragRowId.current = rowId
    setDraggingRowId(rowId)
  }

  function enter(columnId: string) {
    if (dragRowId.current) {
      setDropColumnId(columnId)
    }
  }

  function clear() {
    dragRowId.current = null
    setDraggingRowId(null)
    setDropColumnId(null)
  }

  return { dragRowId, draggingRowId, dropColumnId, start, enter, clear }
}
