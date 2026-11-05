import type { BaseDataViewPresentation } from '@/shared/types/app/components/structures/dataview/BaseDataViewTypes'
import type { BaseDataViewCardGridProps } from '@/shared/types/app/components/structures/cards/BaseDataViewCardGridTypes'
import type { BaseCalendarProps } from '@/shared/types/app/components/structures/calendar/BaseCalendarTypes'
import type { BaseChartProps } from '@/shared/types/app/components/structures/charts/core/BaseChartTypes'
import type { BaseTimelineProps } from '@/shared/types/app/components/structures/timeline/BaseTimelineTypes'
import type { BaseKanbanProps } from '@/shared/types/app/components/structures/kanban/BaseKanbanTypes'
import type { BaseRecordListProps } from '@/shared/types/app/components/structures/list/BaseRecordListTypes'
import type { BaseTableProps } from '@/shared/types/app/components/structures/table/core/BaseTableTypes'

/**
 * Created at: 20/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Type definitions for resolving BaseDataView presentation components.
 */

export type BaseDataViewPresentationRendererProps<TRow> = {
  readonly presentation: BaseDataViewPresentation
  /** Props for the grid when `presentation` is `table`. */
  readonly table?: BaseTableProps<TRow>
  /** Props for the record list when `presentation` is `list`. */
  readonly list?: BaseRecordListProps<TRow>
  /** Props for the card grid when `presentation` is `cards`. */
  readonly cards?: BaseDataViewCardGridProps<TRow>
  /** Props for the board when `presentation` is `kanban`. */
  readonly kanban?: BaseKanbanProps<TRow>
  /** Props for the grid when `presentation` is `calendar`. */
  readonly calendar?: BaseCalendarProps<TRow>
  /** Props for the sequence when `presentation` is `timeline`. */
  readonly timeline?: BaseTimelineProps<TRow>
  /** Props for the chart when `presentation` is `chart`. */
  readonly chart?: BaseChartProps
}
