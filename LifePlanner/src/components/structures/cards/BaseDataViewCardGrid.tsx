import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { BaseDataViewCardGridProps } from '@/shared/types/app/components/structures/cards/BaseDataViewCardGridTypes'

/**
 * Created at: 22/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Responsive card grid for BaseDataView card presentations.
 */

/**
 * Maps row data into module-specific cards for the active DataView presentation.
 */
export function BaseDataViewCardGrid<TRow>({
  data,
  getRowId,
  renderCard,
  loading = false,
  emptyMessage = 'No results found.',
  className,
  'aria-label': ariaLabel = 'Card grid',
}: BaseDataViewCardGridProps<TRow>) {
  if (loading) {
    return (
      <div
        className={joinClassNames('base-data-view-card-grid', className)}
        role="status"
        aria-label={ariaLabel}
      >
        <p className="base-data-view-card-grid__state">Loading...</p>
      </div>
    )
  }

  if (data.length === 0) {
    return (
      <div
        className={joinClassNames('base-data-view-card-grid', className)}
        role="status"
        aria-label={ariaLabel}
      >
        <p className="base-data-view-card-grid__state">{emptyMessage}</p>
      </div>
    )
  }

  return (
    <div
      className={joinClassNames('base-data-view-card-grid', className)}
      role="list"
      aria-label={ariaLabel}
    >
      {data.map((row) => {
        const rowId = getRowId(row)

        return (
          <div key={rowId} className="base-data-view-card-grid__item" role="listitem">
            {renderCard({ row, rowId })}
          </div>
        )
      })}
    </div>
  )
}
