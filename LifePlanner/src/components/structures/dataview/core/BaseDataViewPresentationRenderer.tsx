import { BaseDataViewCardGrid } from '@/components/structures/cards/BaseDataViewCardGrid'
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
  list,
  cards,
}: BaseDataViewPresentationRendererProps<TRow>) {
  switch (presentation) {
    case 'list': {
      if (!list) {
        throw new Error(
          'BaseDataViewPresentationRenderer requires list props when presentation is "list".',
        )
      }

      return <BaseTableGroupedView {...list} />
    }
    case 'cards': {
      if (!cards) {
        throw new Error(
          'BaseDataViewPresentationRenderer requires cards props when presentation is "cards".',
        )
      }

      return <BaseDataViewCardGrid {...cards} />
    }
    case 'kanban':
    case 'calendar':
    default:
      return (
        <div className="base-data-view-body__placeholder">
          {getBaseDataViewPresentationComingSoonLabel(presentation)}
        </div>
      )
  }
}
