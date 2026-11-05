import type { ReactNode } from 'react'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Props for the kanban structure ({@link BaseKanban}).
 */

export type BaseKanbanColumn = {
  readonly id: string
  readonly label: string
  readonly limit?: number
}

export type BaseKanbanProps<TRow> = {
  readonly data: readonly TRow[]
  readonly columns: readonly BaseKanbanColumn[]
  readonly getColumnId: (row: TRow) => string
  readonly getRowId: (row: TRow) => string
  readonly renderCard: (args: { row: TRow; rowId: string }) => ReactNode
  readonly onMove?: (row: TRow, toColumnId: string) => void
  readonly className?: string
  readonly 'aria-label'?: string
}
