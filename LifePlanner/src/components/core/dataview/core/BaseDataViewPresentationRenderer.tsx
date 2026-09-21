import { BaseTable } from '@/components/shared/table/core/BaseTable'
import type { BaseDataViewPresentationRendererProps } from '@/shared/types/app/components/core/dataview/BaseDataViewPresentationRendererTypes'
import { getBaseDataViewPresentationComingSoonLabel } from '@/shared/utils/components/core/dataview/baseDataViewPresentationHelpers'

/**
 * Created at: 20/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Resolves and renders the active BaseDataView presentation component.
 */
export function BaseDataViewPresentationRenderer<TRow>({
  presentation,
  table,
}: BaseDataViewPresentationRendererProps<TRow>) {
  switch (presentation) {
    case 'table': {
      if (!table) {
        throw new Error(
          'BaseDataViewPresentationRenderer requires table props when presentation is "table".',
        )
      }

      return <BaseTable {...table} />
    }
    case 'list':
    case 'cards':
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
