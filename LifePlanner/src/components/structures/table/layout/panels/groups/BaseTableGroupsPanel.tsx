import { BaseButton } from '@/components/core/buttons/BaseButton'
import { BaseCheckbox } from '@/components/core/checkbox/BaseCheckbox'
import { EnumBaseTableFieldPresentation } from '@/shared/enums/app/components/structures/table/core/EnumBaseTableFieldRegistry'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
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
 * Description: Group menu. The title and Clear sit on one row, and each field is a checkbox.
 */
export function BaseTableGroupsPanel({
  columns,
  icons,
  selectedGroupColumnIds,
  onSelectedGroupColumnIdsChange,
  className,
}: BaseTableGroupsPanelProps) {
  const groupOptions = mapGroupableColumnsToOptions(columns)
  const dictionary = useAppDictionary()
  const label = dictionary(EnumAppDictionary.structures.TABLE_GROUP_BY)

  function handleToggleGroupColumn(columnId: string, checked: boolean) {
    onSelectedGroupColumnIdsChange(
      toggleSelectedGroupColumnIds(selectedGroupColumnIds, columnId, checked),
    )
  }

  if (groupOptions.length === 0) {
    return (
      <div className={joinClassNames('base-table-groups-panel', className)}>
        <p className="base-table-groups-panel__state">
          {dictionary(EnumAppDictionary.structures.TABLE_NO_GROUPABLE)}
        </p>
      </div>
    )
  }

  return (
    <div className={joinClassNames('base-table-groups-panel', className)} role="listbox" aria-label={label} aria-multiselectable="true">
      <div className="base-table-groups-panel__head">
        <span>{label}</span>
        <BaseButton
          variant="ghost"
          size="sm"
          className="base-table-groups-panel__clear"
          disabled={selectedGroupColumnIds.length === 0}
          onClick={() => onSelectedGroupColumnIdsChange([])}
        >
          {dictionary(EnumAppDictionary.structures.TABLE_CLEAR)}
        </BaseButton>
      </div>
      <ul className="base-table-groups-panel__options">
        {groupOptions.map((option) => {
          const icon = icons?.[option.id]

          return (
            <li key={option.id}>
              <BaseCheckbox
                checked={selectedGroupColumnIds.includes(option.id)}
                label={
                  icon == null ? (
                    option.label
                  ) : (
                    <span className="base-table-groups-panel__option">
                      <span
                        className={joinClassNames(
                          'base-table-groups-panel__mark',
                          option.presentation === EnumBaseTableFieldPresentation.STATUS &&
                            'base-table-groups-panel__mark--status',
                          option.presentation === EnumBaseTableFieldPresentation.PRIORITY &&
                            'base-table-groups-panel__mark--priority',
                        )}
                      >
                        {icon}
                      </span>
                      <span>{option.label}</span>
                    </span>
                  )
                }
                onCheckedChange={(checked) => handleToggleGroupColumn(option.id, checked)}
              />
            </li>
          )
        })}
      </ul>
    </div>
  )
}
