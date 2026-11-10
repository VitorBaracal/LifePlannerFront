import { BaseButton } from '@/components/core/buttons/BaseButton'
import { BaseCheckbox } from '@/components/core/checkbox/BaseCheckbox'
import { BaseList } from '@/components/core/list/BaseList'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { BaseTableGroupsPanelProps } from '@/shared/types/app/components/structures/table/layout/panels/groups/BaseTableGroupsPanelTypes'
import {
  mapGroupableColumnsToOptions,
  toggleSelectedGroupColumnIds,
} from '@/shared/utils/components/structures/table/layout/panels/groups/baseTableGroupsPanelHelpers'

/**
 * Created at: 21/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Groups drawer panel for selecting enum-like table columns to group by.
 */
export function BaseTableGroupsPanel({
  columns,
  selectedGroupColumnIds,
  onSelectedGroupColumnIdsChange,
  className,
}: BaseTableGroupsPanelProps) {
  const groupOptions = mapGroupableColumnsToOptions(columns)

  function handleToggleGroupColumn(columnId: string, checked: boolean) {
    onSelectedGroupColumnIdsChange(
      toggleSelectedGroupColumnIds(selectedGroupColumnIds, columnId, checked),
    )
  }

  function handleClearSelection() {
    onSelectedGroupColumnIdsChange([])
  }

  if (groupOptions.length === 0) {
    return (
      <div className={joinClassNames('base-table-groups-panel', className)}>
        <p className="base-table-groups-panel__state">
          No groupable fields available.
        </p>
      </div>
    )
  }

  return (
    <div className={joinClassNames('base-table-groups-panel', className)}>
      <div className="base-table-groups-panel__content">
        <p className="base-table-groups-panel__hint">
          Select fields with discrete values to group rows in the list view.
        </p>

        <section className="base-table-groups-panel__section">
          <h3 className="base-table-groups-panel__section-title">Group by</h3>
          <BaseList aria-label="Group by fields">
            {groupOptions.map((option) => (
              <li key={option.id} className="base-list-item">
                <BaseCheckbox
                  row
                  checked={selectedGroupColumnIds.includes(option.id)}
                  label={option.label}
                  onCheckedChange={(checked) =>
                    handleToggleGroupColumn(option.id, checked)
                  }
                />
              </li>
            ))}
          </BaseList>
        </section>
      </div>

      <footer className="base-table-groups-panel__footer">
        <BaseButton
          variant="secondary"
          type="button"
          disabled={selectedGroupColumnIds.length === 0}
          onClick={handleClearSelection}
        >
          Clear
        </BaseButton>
      </footer>
    </div>
  )
}
