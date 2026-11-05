import { useMemo, useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { BaseTable } from '@/components/structures/table/core/BaseTable'
import { BaseTableGroupValueBadge } from '@/components/structures/table/grouping/BaseTableGroupValueBadge'
import type { BaseTableGroupedViewProps } from '@/shared/types/app/components/structures/table/grouping/BaseTableGroupedViewTypes'
import {
  groupTableRowsByColumn,
  resolveGroupColumnPresentation,
} from '@/shared/utils/components/structures/table/core/baseTableRowGroupingHelpers'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 21/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Stacked grouped list presentation with colored section headers and nested tables.
 */
export function BaseTableGroupedView<TRow>({
  groupByColumnId,
  groupColumnDefinitions = [],
  groupSortOrder,
  columns,
  data,
  loading = false,
  className,
  'aria-label': ariaLabel = 'Grouped data table',
  ...tableProps
}: BaseTableGroupedViewProps<TRow>) {
  const [collapsedGroupKeys, setCollapsedGroupKeys] = useState<readonly string[]>([])

  const groupColumn = useMemo(
    () => (groupByColumnId ? columns.find((column) => column.id === groupByColumnId) : undefined),
    [columns, groupByColumnId],
  )

  const groupPresentation = useMemo(
    () =>
      groupByColumnId
        ? resolveGroupColumnPresentation(groupByColumnId, groupColumnDefinitions)
        : undefined,
    [groupByColumnId, groupColumnDefinitions],
  )

  const groups = useMemo(() => {
    if (!groupColumn || loading || data.length === 0) {
      return []
    }

    return groupTableRowsByColumn(data, groupColumn, groupSortOrder)
  }, [data, groupColumn, groupSortOrder, loading])

  const collapsedGroupKeySet = useMemo(
    () => new Set(collapsedGroupKeys),
    [collapsedGroupKeys],
  )

  function handleToggleGroup(groupKey: string) {
    setCollapsedGroupKeys((currentKeys) =>
      currentKeys.includes(groupKey)
        ? currentKeys.filter((key) => key !== groupKey)
        : [...currentKeys, groupKey],
    )
  }

  if (!groupByColumnId || !groupColumn || loading || data.length === 0) {
    return (
      <BaseTable
        columns={columns}
        data={data}
        loading={loading}
        className={className}
        aria-label={ariaLabel}
        {...tableProps}
      />
    )
  }

  return (
    <div
      className={joinClassNames('base-table-grouped', className)}
      role="region"
      aria-label={ariaLabel}
    >
      {groups.map((group) => {
        const isCollapsed = collapsedGroupKeySet.has(group.key)

        return (
          <section
            key={group.key}
            className="base-table-grouped__section"
            aria-label={`${group.label} group`}
          >
            <header className="base-table-grouped__header">
              <button
                type="button"
                className="base-table-grouped__toggle"
                aria-expanded={!isCollapsed}
                aria-label={`${isCollapsed ? 'Expand' : 'Collapse'} ${group.label} group`}
                onClick={() => handleToggleGroup(group.key)}
              >
                {isCollapsed ? (
                  <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <ChevronUp size={16} strokeWidth={1.75} aria-hidden="true" />
                )}
              </button>

              <BaseTableGroupValueBadge
                presentation={groupPresentation}
                value={group.rawValue}
              />

              <span className="base-table-grouped__count">{group.rows.length}</span>
            </header>

            {!isCollapsed ? (
              <BaseTable
                {...tableProps}
                columns={columns}
                data={group.rows}
                className="base-table base-table--grouped-section"
                aria-label={`${group.label} rows`}
              />
            ) : null}
          </section>
        )
      })}
    </div>
  )
}
