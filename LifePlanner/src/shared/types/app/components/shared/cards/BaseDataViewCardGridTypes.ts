import type { ReactNode } from 'react'

/**
 * Created at: 22/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Type definitions for the {@link BaseDataViewCardGrid} presentation widget.
 */

export type BaseDataViewCardRenderContext<TRow> = {
  readonly row: TRow
  readonly rowId: string
}

export type BaseDataViewCardGridProps<TRow> = {
  readonly data: readonly TRow[]
  readonly getRowId: (row: TRow) => string
  readonly renderCard: (context: BaseDataViewCardRenderContext<TRow>) => ReactNode
  readonly loading?: boolean
  readonly emptyMessage?: ReactNode
  readonly className?: string
  readonly 'aria-label'?: string
}
