import { useMemo, useState, type ReactNode } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { BaseCheckbox } from '@/components/core/checkbox/BaseCheckbox'
import { BaseTableRowActionsMenu } from '@/components/structures/table/actions/BaseTableRowActionsMenu'
import { getBaseTableCellValue } from '@/shared/utils/components/structures/table/core/getBaseTableCellValue'
import { resolveBaseTableRowActions } from '@/shared/utils/components/structures/table/actions/baseTableRowActionsHelpers'
import {
  getBaseTableCellAlignClass,
  getBaseTableHeadCellAlignClass,
  resolveBaseTableToggleAllSelection,
  resolveBaseTableToggleRowSelection,
  resolveNextBaseTableSort,
} from '@/shared/utils/components/structures/table/core/baseTableHelpers'
import {
  getBaseTableColumnWidthStyle,
  resolveBaseTableColumnWidthPercents,
} from '@/shared/utils/components/structures/table/core/baseTableColumnWidthHelpers'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import {
  type BaseTableProps,
} from '@/shared/types/app/components/structures/table/core/BaseTableTypes'

const EMPTY_CELL_PLACEHOLDER = '-'

/**
 * Created at: 31/08/2026
 * Author: Vitor Guimaraes TI
 * Module: Shared
 * Description: Core data table grid with column headers, rows, sort, and row selection.
 */

function SortIcon({
  columnId,
  sort,
}: {
  readonly columnId: string
  readonly sort: BaseTableProps<unknown>['sort']
}) {
  const isActive = sort?.columnId === columnId

  return (
    <span
      className={joinClassNames(
        'base-table__sort-icon',
        isActive && 'base-table__sort-icon--active',
        isActive && sort.direction === 'asc' && 'base-table__sort-icon--asc',
        isActive && sort.direction === 'desc' && 'base-table__sort-icon--desc',
      )}
      aria-hidden="true"
    >
      <ChevronUp
        size={11}
        strokeWidth={2.25}
        className="base-table__sort-icon-chevron base-table__sort-icon-chevron--up"
      />
      <ChevronDown
        size={11}
        strokeWidth={2.25}
        className="base-table__sort-icon-chevron base-table__sort-icon-chevron--down"
      />
    </span>
  )
}

/**
 * Cross-module table widget driven by column definitions and row data.
 */
export function BaseTable<TRow>({
  columns,
  data,
  getRowId,
  loading = false,
  emptyMessage,
  sort = null,
  onSortChange,
  selectedRowIds = [],
  onSelectedRowIdsChange,
  className,
  'aria-label': ariaLabel = 'Data table',
  actions,
}: BaseTableProps<TRow>) {
  const [openActionsRowId, setOpenActionsRowId] = useState<string | null>(null)
  const selectedIds = useMemo(() => new Set(selectedRowIds), [selectedRowIds])
  const selectionEnabled = onSelectedRowIdsChange != null
  const actionsEnabled = actions != null
  const primaryColumnId = columns[0]?.id
  const columnCount =
    columns.length + (selectionEnabled ? 1 : 0) + (actionsEnabled ? 1 : 0)
  const allRowIds = useMemo(() => data.map((row) => getRowId(row)), [data, getRowId])
  const allSelected =
    selectionEnabled &&
    allRowIds.length > 0 &&
    allRowIds.every((rowId) => selectedIds.has(rowId))
  const someSelected =
    selectionEnabled && allRowIds.some((rowId) => selectedIds.has(rowId))
  const columnWidthPercents = useMemo(
    () => resolveBaseTableColumnWidthPercents(columns),
    [columns],
  )

  function handleHeaderSort(columnId: string, sortable?: boolean) {
    if (!sortable || !onSortChange) {
      return
    }

    onSortChange(resolveNextBaseTableSort(sort, columnId))
  }

  function handleToggleAllRows() {
    if (!onSelectedRowIdsChange) {
      return
    }

    onSelectedRowIdsChange(
      resolveBaseTableToggleAllSelection(allSelected, allRowIds),
    )
  }

  function handleToggleRow(rowId: string) {
    if (!onSelectedRowIdsChange) {
      return
    }

    onSelectedRowIdsChange(
      resolveBaseTableToggleRowSelection(
        selectedRowIds,
        rowId,
        selectedIds.has(rowId),
      ),
    )
  }

  const dictionary = useAppDictionary()
  const resolvedEmpty = emptyMessage ?? dictionary(EnumAppDictionary.structures.TABLE_EMPTY)

  let bodyContent: ReactNode

  if (loading) {
    bodyContent = (
      <tr>
        <td
          className="base-table__state-cell"
          colSpan={columnCount}
        >
          {dictionary(EnumAppDictionary.structures.TABLE_LOADING)}
        </td>
      </tr>
    )
  } else if (data.length === 0) {
    bodyContent = (
      <tr>
        <td
          className="base-table__state-cell"
          colSpan={columnCount}
        >
          {resolvedEmpty}
        </td>
      </tr>
    )
  } else {
    bodyContent = data.map((row) => {
      const rowId = getRowId(row)
      const isSelected = selectedIds.has(rowId)

      return (
        <tr
          key={rowId}
          className={joinClassNames(
            'base-table__row',
            isSelected && 'base-table__row--selected',
          )}
        >
          {selectionEnabled ? (
            <td className="base-table__cell base-table__cell--selection">
              <BaseCheckbox
                checked={isSelected}
                onCheckedChange={() => handleToggleRow(rowId)}
                aria-label={`Select row ${rowId}`}
              />
            </td>
          ) : null}
          {columns.map((column) => {
            const value = getBaseTableCellValue(row, column)
            const cellContent = column.cell
              ? column.cell({ row, value })
              : value == null || value === ''
                ? EMPTY_CELL_PLACEHOLDER
                : String(value)

            return (
              <td
                key={column.id}
                className={joinClassNames(
                  'base-table__cell',
                  column.id === primaryColumnId && 'base-table__cell--primary',
                  getBaseTableCellAlignClass(column.align),
                  column.className,
                )}
              >
                <div
                  className="base-table__cell-content"
                  title={
                    typeof value === 'string' && value
                      ? value
                      : typeof cellContent === 'string'
                        ? cellContent
                        : undefined
                  }
                >
                  {cellContent}
                </div>
              </td>
            )
          })}
          {actionsEnabled && actions ? (
            <td
              className={joinClassNames(
                'base-table__cell',
                'base-table__cell--actions',
                getBaseTableCellAlignClass(actions.align ?? 'center'),
              )}
            >
              <BaseTableRowActionsMenu
                row={row}
                rowId={rowId}
                items={resolveBaseTableRowActions(actions, { row, rowId })}
                isOpen={openActionsRowId === rowId}
                onOpenChange={(open) =>
                  setOpenActionsRowId(open ? rowId : null)
                }
              />
            </td>
          ) : null}
        </tr>
      )
    })
  }

  return (
    <div className={joinClassNames('base-table', className)}>
      <div className="base-table__scroll">
        <table className="base-table__grid" aria-label={ariaLabel}>
          <colgroup>
            {selectionEnabled ? (
              <col className="base-table__col base-table__col--selection" />
            ) : null}
            {columns.map((column, index) => (
              <col
                key={column.id}
                className="base-table__col"
                style={getBaseTableColumnWidthStyle(columnWidthPercents[index] ?? 0)}
              />
            ))}
            {actionsEnabled ? (
              <col className="base-table__col base-table__col--actions" />
            ) : null}
          </colgroup>
          <thead className="base-table__head">
            <tr className="base-table__head-row">
              {selectionEnabled ? (
                <th
                  scope="col"
                  className="base-table__head-cell base-table__head-cell--selection"
                >
                  <BaseCheckbox
                    checked={allSelected}
                    indeterminate={someSelected && !allSelected}
                    onCheckedChange={handleToggleAllRows}
                    aria-label="Select All Rows"
                  />
                </th>
              ) : null}
              {columns.map((column) => {
                const isSorted = sort?.columnId === column.id
                const ariaSort =
                  !column.sortable || !onSortChange
                    ? undefined
                    : isSorted
                      ? sort.direction === 'asc'
                        ? 'ascending'
                        : 'descending'
                      : 'none'

                return (
                  <th
                    key={column.id}
                    scope="col"
                    aria-sort={ariaSort}
                    className={joinClassNames(
                      'base-table__head-cell',
                      getBaseTableHeadCellAlignClass(column.align),
                      column.sortable && 'base-table__head-cell--sortable',
                    )}
                  >
                    {column.sortable && onSortChange ? (
                      <button
                        type="button"
                        className="base-table__sort-button"
                        onClick={() => handleHeaderSort(column.id, column.sortable)}
                      >
                        <span className="base-table__head-label">{column.header}</span>
                        <SortIcon columnId={column.id} sort={sort} />
                      </button>
                    ) : (
                      <span className="base-table__head-label">{column.header}</span>
                    )}
                  </th>
                )
              })}
              {actionsEnabled && actions ? (
                <th
                  scope="col"
                  className={joinClassNames(
                    'base-table__head-cell',
                    'base-table__head-cell--actions',
                    getBaseTableHeadCellAlignClass(actions.align ?? 'center'),
                  )}
                >
                  {actions.header ?? 'Actions'}
                </th>
              ) : null}
            </tr>
          </thead>
          <tbody className="base-table__body">{bodyContent}</tbody>
        </table>
      </div>
    </div>
  )
}
