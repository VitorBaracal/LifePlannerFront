import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { BaseRecordListProps } from '@/shared/types/app/components/structures/list/BaseRecordListTypes'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: One-column record list. Not Core {@link BaseList}, which is for menus.
 */

/**
 * Renders one reading row per record. Standalone, or as the DataView `list` body.
 */
export function BaseRecordList<TRow>({
  data,
  getRowId,
  renderRow,
  density = 'comfortable',
  onRowActivate,
  loading = false,
  emptyMessage = 'No results found.',
  className,
  'aria-label': ariaLabel = 'Record list',
}: BaseRecordListProps<TRow>) {
  if (loading) {
    return (
      <div
        className={joinClassNames('base-record-list', className)}
        role="status"
        aria-label={ariaLabel}
      >
        <p className="base-record-list__state">Loading...</p>
      </div>
    )
  }

  if (data.length === 0) {
    return (
      <div
        className={joinClassNames('base-record-list', className)}
        role="status"
        aria-label={ariaLabel}
      >
        <p className="base-record-list__state">{emptyMessage}</p>
      </div>
    )
  }

  return (
    <div
      className={joinClassNames(
        'base-record-list',
        `base-record-list--${density}`,
        className,
      )}
      role="list"
      aria-label={ariaLabel}
    >
      {data.map((row) => {
        const rowId = getRowId(row)
        const activate = onRowActivate
          ? () => {
              onRowActivate(row)
            }
          : undefined

        return (
          <div
            key={rowId}
            className={joinClassNames(
              'base-record-list__row',
              activate && 'base-record-list__row--activatable',
            )}
            role="listitem"
            tabIndex={activate ? 0 : undefined}
            onClick={activate}
            onKeyDown={
              activate
                ? (event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      activate()
                    }
                  }
                : undefined
            }
          >
            {renderRow({ row, rowId })}
          </div>
        )
      })}
    </div>
  )
}
