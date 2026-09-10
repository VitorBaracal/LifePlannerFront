import { BaseButton } from '@/components/core/buttons/BaseButton'
import { joinClassNames } from '@/shared/utils/components/core/joinClassNames'
import type { BaseTableFiltersPanelProps } from '@/shared/types/app/components/shared/table/layout/panels/filters/BaseTableFiltersPanelTypes'
import { BaseTableFilterFieldList } from '@/components/shared/table/layout/panels/filters/BaseTableFilterField'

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

  if (structureLoading) {
    return (
      <div className={joinClassNames('base-table-filters-panel', className)}>
        <p className="base-table-filters-panel__state">Loading filters...</p>
      </div>
    )
  }

  if (entityFilters.length === 0 && dateFilters.length === 0) {
    return (
      <div className={joinClassNames('base-table-filters-panel', className)}>
        <p className="base-table-filters-panel__state">No filters available.</p>
      </div>
    )
  }

  return (
    <div className={joinClassNames('base-table-filters-panel', className)}>
      <div className="base-table-filters-panel__content">
        {entityFilters.length > 0 ? (
          <section className="base-table-filters-panel__section">
            <h3 className="base-table-filters-panel__section-title">Entity filters</h3>
            <BaseTableFilterFieldList
              definitions={entityFilters}
              values={values}
              onValuesChange={onValuesChange}
            />
          </section>
        ) : null}

        {dateFilters.length > 0 ? (
          <section className="base-table-filters-panel__section">
            <h3 className="base-table-filters-panel__section-title">Date filters</h3>
            <BaseTableFilterFieldList
              definitions={dateFilters}
              values={values}
              onValuesChange={onValuesChange}
            />
          </section>
        ) : null}
      </div>

      <footer className="base-table-filters-panel__footer">
        <BaseButton variant="secondary" type="button" disabled={isBusy} onClick={onClear}>
          Clear
        </BaseButton>
        <BaseButton type="button" disabled={isBusy} onClick={onApply}>
          Apply Filters
        </BaseButton>
      </footer>
    </div>
  )
}
