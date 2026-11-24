import { BaseButton } from '@/components/core/buttons/BaseButton'
import { BaseScroll } from '@/components/core/scroll/BaseScroll'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { BaseTableFiltersPanelProps } from '@/shared/types/app/components/structures/table/layout/panels/filters/BaseTableFiltersPanelTypes'
import { BaseTableFilterFieldList } from '@/components/structures/table/layout/panels/filters/BaseTableFilterField'

/**
 * Created at: 01/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Dynamic filters drawer panel driven by web service structure=true metadata.
 */
export function BaseTableFiltersPanel({
  entityFilters,
  dateFilters,
  values,
  onValuesChange,
  onApply,
  onClear,
  loading = false,
  structureLoading = false,
  className,
}: BaseTableFiltersPanelProps) {
  const isBusy = loading || structureLoading
  const dictionary = useAppDictionary()

  if (structureLoading) {
    return (
      <div className={joinClassNames('base-table-filters-panel', className)}>
        <p className="base-table-filters-panel__state">{dictionary(EnumAppDictionary.structures.TABLE_LOADING_FILTERS)}</p>
      </div>
    )
  }

  if (entityFilters.length === 0 && dateFilters.length === 0) {
    return (
      <div className={joinClassNames('base-table-filters-panel', className)}>
        <p className="base-table-filters-panel__state">{dictionary(EnumAppDictionary.structures.TABLE_NO_FILTERS)}</p>
      </div>
    )
  }

  return (
    <div className={joinClassNames('base-table-filters-panel', className)}>
      <BaseScroll className="base-table-filters-panel__content">
        {entityFilters.length > 0 ? (
          <section className="base-table-filters-panel__section">
            <h3 className="base-table-filters-panel__section-title">{dictionary(EnumAppDictionary.structures.TABLE_ENTITY_FILTERS)}</h3>
            <BaseTableFilterFieldList
              definitions={entityFilters}
              values={values}
              onValuesChange={onValuesChange}
            />
          </section>
        ) : null}

        {dateFilters.length > 0 ? (
          <section className="base-table-filters-panel__section">
            <h3 className="base-table-filters-panel__section-title">{dictionary(EnumAppDictionary.structures.TABLE_DATE_FILTERS)}</h3>
            <BaseTableFilterFieldList
              definitions={dateFilters}
              values={values}
              onValuesChange={onValuesChange}
            />
          </section>
        ) : null}
      </BaseScroll>

      <footer className="base-table-filters-panel__footer">
        <BaseButton variant="secondary" type="button" disabled={isBusy} onClick={onClear}>
          {dictionary(EnumAppDictionary.structures.TABLE_CLEAR)}
        </BaseButton>
        <BaseButton type="button" disabled={isBusy} onClick={onApply}>
          {dictionary(EnumAppDictionary.structures.TABLE_APPLY)}
        </BaseButton>
      </footer>
    </div>
  )
}
