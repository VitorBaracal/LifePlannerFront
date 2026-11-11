import type { ReactNode } from 'react'
import type { BaseMenuEntry } from '@/shared/types/app/components/core/menu/BaseMenuTypes'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Props for the kanban structure ({@link BaseKanban}). A column change is reported to the feature, which persists the field.
 */

export type BaseKanbanMoveSource = 'drag' | 'next' | 'menu'

export type BaseKanbanColumn = {
  readonly id: string
  readonly label: string
  readonly icon?: ReactNode
  readonly limit?: number
}

export type BaseKanbanCardContext<TRow> = {
  readonly row: TRow
  readonly rowId: string
  readonly columnId: string
}

export type BaseKanbanColumnChange<TRow> = {
  readonly row: TRow
  readonly rowId: string
  readonly field: string
  readonly fromColumnId: string
  readonly toColumnId: string
  readonly source: BaseKanbanMoveSource
}

export type BaseKanbanCreateRequest = {
  readonly field: string
  readonly columnId: string
}

export type BaseKanbanProps<TRow> = {
  readonly 'aria-label'?: string
  readonly field: string
  readonly isLoading?: boolean
  readonly data: readonly TRow[]
  readonly columns: readonly BaseKanbanColumn[]
  readonly renderCard: (context: BaseKanbanCardContext<TRow>) => ReactNode
  readonly cardActions?: (context: BaseKanbanCardContext<TRow>) => readonly BaseMenuEntry[]
  readonly getColumnId: (row: TRow) => string
  readonly getRowId: (row: TRow) => string
  readonly onMove?: (change: BaseKanbanColumnChange<TRow>) => void
  readonly onCreate?: (request: BaseKanbanCreateRequest) => void
  readonly className?: string
}
