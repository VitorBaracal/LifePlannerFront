import type { ReactNode } from 'react'
import type { BaseMenuEntry } from '@/shared/types/app/components/core/menu/BaseMenuTypes'

/**
 * Created at: 22/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Type definitions for the {@link BaseDataViewCardGrid} presentation. The feature owns each card.
 */

export type BaseDataViewCardRenderContext<TRow> = {
  readonly row: TRow
  readonly rowId: string
}

export type BaseDataViewCardGridProps<TRow> = {
  readonly 'aria-label'?: string
  readonly loading?: boolean
  readonly data: readonly TRow[]
  readonly renderCard: (context: BaseDataViewCardRenderContext<TRow>) => ReactNode
  readonly cardActions?: (context: BaseDataViewCardRenderContext<TRow>) => readonly BaseMenuEntry[]
  readonly emptyMessage?: ReactNode
  readonly getRowId: (row: TRow) => string
  readonly className?: string
}
