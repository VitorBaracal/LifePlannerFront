import { BaseList } from '@/components/core/list/BaseList'
import { joinClassNames } from '@/shared/utils/components/core/joinClassNames'
import type { BaseTableFieldsPanelProps } from '@/shared/types/app/components/shared/table/layout/panels/settings/fields/BaseTableFieldsPanelTypes'
import { mapColumnsToFieldItems } from '@/shared/utils/components/shared/table/layout/panels/settings/fields/mapColumnsToFieldItems'

/**
 * Created at: 07/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Column visibility sub-panel for the Customize Table settings drawer.
 */
export function BaseTableFieldsPanel<TRow>({
  columns,
  visibleColumnIds,
  onVisibleColumnIdsChange,
  className,
}: BaseTableFieldsPanelProps<TRow>) {
  const fieldItems = mapColumnsToFieldItems(columns, visibleColumnIds)

  function handleToggleColumn(columnId: string, checked: boolean) {
    const alwaysVisibleIds = fieldItems
      .filter((item) => !item.hideable)
      .map((item) => item.id)
    const hideableItems = fieldItems.filter((item) => item.hideable)
    const hideableVisible = new Set(
      visibleColumnIds.filter((id) => hideableItems.some((item) => item.id === id)),
    )

    if (checked) {
      hideableVisible.add(columnId)
    } else {
      hideableVisible.delete(columnId)
    }

    const nextHideableVisible = hideableItems
      .map((item) => item.id)
      .filter((id) => hideableVisible.has(id))

    if (nextHideableVisible.length === 0) {
      const fallbackId = hideableItems[0]?.id ?? columns[0]?.id

      if (fallbackId) {
        onVisibleColumnIdsChange([...new Set([...alwaysVisibleIds, fallbackId])])
      }

      return
    }

    onVisibleColumnIdsChange([...new Set([...alwaysVisibleIds, ...nextHideableVisible])])
  }

  if (fieldItems.length === 0) {
    return (
      <div className={joinClassNames('base-table-fields-panel', className)}>
        <p className="base-table-fields-panel__state">No fields available.</p>
      </div>
    )
  }

  return (
    <div className={joinClassNames('base-table-fields-panel', className)}>
      <div className="base-table-fields-panel__content">
        <BaseList aria-label="Table Fields">
          {fieldItems.map((item) => (
            <li key={item.id} className="base-list-item">
              <label className="base-list-item__checkbox">
                <input
                  type="checkbox"
                  checked={item.checked}
                  disabled={!item.hideable}
                  onChange={(event) => handleToggleColumn(item.id, event.target.checked)}
                />
                <span className="base-list-item__checkbox-label">{item.label}</span>
              </label>
            </li>
          ))}
        </BaseList>
      </div>
    </div>
  )
}
