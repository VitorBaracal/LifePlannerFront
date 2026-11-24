import { useMemo, useState, type ReactNode } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { BaseRecordList } from '@/components/structures/list/core/BaseRecordList'
import { BaseTableGroupValueBadge } from '@/components/structures/table/grouping/BaseTableGroupValueBadge'
import type { BaseTableFieldPresentation } from '@/shared/enums/app/components/structures/table/core/EnumBaseTableFieldRegistry'
import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'
import type { BaseMenuEntry } from '@/shared/types/app/components/core/menu/BaseMenuTypes'
import type { BaseRecordListRowContext } from '@/shared/types/app/components/structures/list/BaseRecordListTypes'
import { groupTableRowsByColumn } from '@/shared/utils/components/structures/table/core/baseTableRowGroupingHelpers'

/**
 * Created at: 23/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Sprint task list split into the same group sections as the task table, without a grid.
 */

export type SprintTaskGroupLevel = {
  readonly id: string
  readonly accessorKey: 'status' | 'priority'
  readonly header: string
  readonly presentation?: BaseTableFieldPresentation
  readonly sortOrder: readonly string[]
}

export type SprintTaskGroupedListProps = {
  readonly loading: boolean
  readonly data: readonly ResponseGetTaskRowType[]
  readonly emptyMessage: string
  readonly ariaLabel: string
  readonly levels: readonly SprintTaskGroupLevel[]
  readonly getRowId: (row: ResponseGetTaskRowType) => string
  readonly renderRow: (context: BaseRecordListRowContext<ResponseGetTaskRowType>) => ReactNode
  readonly rowActions?: (context: BaseRecordListRowContext<ResponseGetTaskRowType>) => readonly BaseMenuEntry[]
  readonly onRowActivate: (context: BaseRecordListRowContext<ResponseGetTaskRowType>) => void
}

export function SprintTaskGroupedList({
  loading,
  data,
  emptyMessage,
  ariaLabel,
  levels,
  getRowId,
  renderRow,
  rowActions,
  onRowActivate,
}: SprintTaskGroupedListProps) {
  const [collapsedGroupKeys, setCollapsedGroupKeys] = useState<readonly string[]>([])

  function toggleGroup(path: string) {
    setCollapsedGroupKeys((current) =>
      current.includes(path) ? current.filter((key) => key !== path) : [...current, path],
    )
  }

  if (loading || data.length === 0 || levels.length === 0) {
    return (
      <BaseRecordList
        data={data}
        loading={loading}
        emptyMessage={emptyMessage}
        aria-label={ariaLabel}
        getRowId={getRowId}
        renderRow={renderRow}
        rowActions={rowActions}
        onRowActivate={onRowActivate}
      />
    )
  }

  return (
    <div className="sprint-task-board__groups" role="region" aria-label={ariaLabel}>
      <SprintTaskGroupSections
        levels={levels}
        data={data}
        path=""
        collapsedGroupKeys={collapsedGroupKeys}
        onToggleGroup={toggleGroup}
        getRowId={getRowId}
        renderRow={renderRow}
        rowActions={rowActions}
        onRowActivate={onRowActivate}
      />
    </div>
  )
}

type SprintTaskGroupSectionsProps = {
  readonly levels: readonly SprintTaskGroupLevel[]
  readonly data: readonly ResponseGetTaskRowType[]
  readonly path: string
  readonly collapsedGroupKeys: readonly string[]
  readonly onToggleGroup: (path: string) => void
  readonly getRowId: (row: ResponseGetTaskRowType) => string
  readonly renderRow: (context: BaseRecordListRowContext<ResponseGetTaskRowType>) => ReactNode
  readonly rowActions?: (context: BaseRecordListRowContext<ResponseGetTaskRowType>) => readonly BaseMenuEntry[]
  readonly onRowActivate: (context: BaseRecordListRowContext<ResponseGetTaskRowType>) => void
}

function SprintTaskGroupSections({
  levels,
  data,
  path,
  collapsedGroupKeys,
  onToggleGroup,
  getRowId,
  renderRow,
  rowActions,
  onRowActivate,
}: SprintTaskGroupSectionsProps) {
  const level = levels[0]
  const rest = levels.slice(1)
  const groups = useMemo(() => {
    if (level == null || data.length === 0) {
      return []
    }

    return groupTableRowsByColumn(
      data,
      {
        id: level.id,
        accessorKey: level.accessorKey,
        header: level.header,
      },
      level.sortOrder,
    )
  }, [data, level])

  if (level == null) {
    return null
  }

  return (
    <>
      {groups.map((group) => {
        const groupPath = path === '' ? group.key : `${path}/${group.key}`
        const isCollapsed = collapsedGroupKeys.includes(groupPath)

        return (
          <section key={groupPath} className="base-table-grouped__section" aria-label={`${group.label} group`}>
            <header className="base-table-grouped__header">
              <button
                type="button"
                className="base-table-grouped__toggle"
                aria-expanded={!isCollapsed}
                aria-label={`${isCollapsed ? 'Expand' : 'Collapse'} ${group.label} group`}
                onClick={() => onToggleGroup(groupPath)}
              >
                {isCollapsed ? (
                  <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <ChevronUp size={16} strokeWidth={1.75} aria-hidden="true" />
                )}
              </button>
              <BaseTableGroupValueBadge presentation={level.presentation} value={group.rawValue} />
              <span className="base-table-grouped__count">{group.rows.length}</span>
            </header>
            {isCollapsed ? null : rest.length > 0 ? (
              <div className="sprint-task-board__group-nest">
                <SprintTaskGroupSections
                  levels={rest}
                  data={group.rows}
                  path={groupPath}
                  collapsedGroupKeys={collapsedGroupKeys}
                  onToggleGroup={onToggleGroup}
                  getRowId={getRowId}
                  renderRow={renderRow}
                  rowActions={rowActions}
                  onRowActivate={onRowActivate}
                />
              </div>
            ) : (
              <BaseRecordList
                data={group.rows}
                aria-label={`${group.label} rows`}
                getRowId={getRowId}
                renderRow={renderRow}
                rowActions={rowActions}
                onRowActivate={onRowActivate}
              />
            )}
          </section>
        )
      })}
    </>
  )
}
