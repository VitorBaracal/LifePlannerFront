import { BaseDataViewCardGrid } from '@/components/structures/cards/core/BaseDataViewCardGrid'
import { BaseCalendar } from '@/components/structures/calendar/core/BaseCalendar'
import { BaseChart } from '@/components/structures/charts/core/BaseChart'
import { BaseTimeline } from '@/components/structures/timeline/core/BaseTimeline'
import { BaseKanban } from '@/components/structures/kanban/core/BaseKanban'
import { BaseRecordList } from '@/components/structures/list/core/BaseRecordList'
import { BaseTableGroupedView } from '@/components/structures/table/grouping/BaseTableGroupedView'
import type { BaseDataViewPresentationRendererProps } from '@/shared/types/app/components/structures/dataview/BaseDataViewPresentationRendererTypes'
import { getBaseDataViewPresentationComingSoonLabel } from '@/shared/utils/components/structures/dataview/baseDataViewPresentationHelpers'

/**
 * Created at: 20/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Resolves and renders the active BaseDataView presentation component.
 */
export function BaseDataViewPresentationRenderer<TRow>({
  presentation,
  table,
  list,
  cards,
  kanban,
  calendar,
  timeline,
  chart,
}: BaseDataViewPresentationRendererProps<TRow>) {
  switch (presentation) {
    case 'table': {
      if (!table) {
        throw new Error(
          'BaseDataViewPresentationRenderer requires table props when presentation is "table".',
        )
      }

      return <BaseTableGroupedView {...table} />
    }
    case 'list': {
      if (!list) {
        throw new Error(
          'BaseDataViewPresentationRenderer requires list props when presentation is "list".',
        )
      }

      return <BaseRecordList {...list} />
    }
    case 'cards': {
      if (!cards) {
        throw new Error(
          'BaseDataViewPresentationRenderer requires cards props when presentation is "cards".',
        )
      }

      return <BaseDataViewCardGrid {...cards} />
    }
    case 'kanban': {
      if (!kanban) {
        throw new Error(
          'BaseDataViewPresentationRenderer requires kanban props when presentation is "kanban".',
        )
      }

      return <BaseKanban {...kanban} />
    }
    case 'calendar': {
      if (!calendar) {
        throw new Error(
          'BaseDataViewPresentationRenderer requires calendar props when presentation is "calendar".',
        )
      }

      return <BaseCalendar {...calendar} />
    }
    case 'timeline': {
      if (!timeline) {
        throw new Error(
          'BaseDataViewPresentationRenderer requires timeline props when presentation is "timeline".',
        )
      }

      return <BaseTimeline {...timeline} />
    }
    case 'chart': {
      if (!chart) {
        throw new Error(
          'BaseDataViewPresentationRenderer requires chart props when presentation is "chart".',
        )
      }

      return <BaseChart {...chart} />
    }
    default:
      return (
        <div className="base-data-view-body__placeholder">
          {getBaseDataViewPresentationComingSoonLabel(presentation)}
        </div>
      )
  }
}
