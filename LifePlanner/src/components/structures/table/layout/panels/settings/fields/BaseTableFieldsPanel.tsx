import { BaseCheckbox } from '@/components/core/checkbox/BaseCheckbox'
import { BaseList } from '@/components/core/list/BaseList'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { BaseTableFieldsPanelProps } from '@/shared/types/app/components/structures/table/layout/panels/settings/fields/BaseTableFieldsPanelTypes'
import { mapColumnsToFieldItems } from '@/shared/utils/components/structures/table/layout/panels/settings/fields/mapColumnsToFieldItems'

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
  const dictionary = useAppDictionary()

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
        <p className="base-table-fields-panel__state">{dictionary(EnumAppDictionary.structures.TABLE_NO_FIELDS)}</p>
      </div>
    )
  }

  return (
    <div className={joinClassNames('base-table-fields-panel', className)}>
      <div className="base-table-fields-panel__content">
        <BaseList aria-label={dictionary(EnumAppDictionary.structures.TABLE_FIELDS_LIST)}>
          {fieldItems.map((item) => (
            <li key={item.id} className="base-list-item">
              <BaseCheckbox
                row
                checked={item.checked}
                disabled={!item.hideable}
                label={item.label}
                onCheckedChange={(checked) => handleToggleColumn(item.id, checked)}
              />
            </li>
          ))}
        </BaseList>
      </div>
    </div>
  )
}
