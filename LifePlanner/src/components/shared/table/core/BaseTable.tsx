import { useMemo, type ReactNode } from 'react'
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react'
import { getBaseTableCellValue } from '@/shared/utils/components/shared/table/core/getBaseTableCellValue'
import { joinClassNames } from '@/shared/utils/components/core/joinClassNames'
import {
  type BaseTableProps,
} from '@/shared/types/app/components/shared/table/core/BaseTableTypes'

/**
 * Created at: 31/08/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Core data table grid — column headers, rows, sort, and row selection.
 */

function SortIcon({
  columnId,
  sort,
}: {
  readonly columnId: string
  readonly sort: BaseTableProps<unknown>['sort']
}) {
  if (!sort || sort.columnId !== columnId) {
    return <ArrowUpDown size={12} strokeWidth={2} aria-hidden="true" />
  }

  if (sort.direction === 'asc') {
    return <ArrowUp size={12} strokeWidth={2} aria-hidden="true" />
  }

  return <ArrowDown size={12} strokeWidth={2} aria-hidden="true" />
}

/**
 * Cross-module table widget driven by column definitions and row data.
 */
export function BaseTable<TRow>({
  columns,
  data,
  getRowId,
  loading = false,
  emptyMessage = 'No results found.',
  sort = null,
  onSortChange,
  selectedRowIds = [],
  onSelectedRowIdsChange,
  className,
  'aria-label': ariaLabel = 'Data table',
}: BaseTableProps<TRow>) {
  const selectedIds = useMemo(() => new Set(selectedRowIds), [selectedRowIds])
  const selectionEnabled = onSelectedRowIdsChange != null
  const allRowIds = useMemo(() => data.map((row) => getRowId(row)), [data, getRowId])
  const allSelected =
    selectionEnabled &&
    allRowIds.length > 0 &&
    allRowIds.every((rowId) => selectedIds.has(rowId))
  const someSelected =
    selectionEnabled && allRowIds.some((rowId) => selectedIds.has(rowId))

  function handleHeaderSort(columnId: string, sortable?: boolean) {
    if (!sortable || !onSortChange) {
      return
    }

    if (!sort || sort.columnId !== columnId) {
      onSortChange({ columnId, direction: 'asc' })
      return
    }

    if (sort.direction === 'asc') {
      onSortChange({ columnId, direction: 'desc' })
      return
    }

    onSortChange(null)
  }

  function handleToggleAllRows() {
    if (!onSelectedRowIdsChange) {
      return
    }

    if (allSelected) {
      onSelectedRowIdsChange([])
      return
    }

    onSelectedRowIdsChange(allRowIds)
  }

  function handleToggleRow(rowId: string) {
    if (!onSelectedRowIdsChange) {
      return
    }

    if (selectedIds.has(rowId)) {
      onSelectedRowIdsChange(selectedRowIds.filter((id) => id !== rowId))
      return
    }

    onSelectedRowIdsChange([...selectedRowIds, rowId])
  }

  let bodyContent: ReactNode

  if (loading) {
    bodyContent = (
      <tr>
        <td
          className="base-table__state-cell"
          colSpan={columns.length + (selectionEnabled ? 1 : 0)}
        >
          Loading...
        </td>
      </tr>
    )
  } else if (data.length === 0) {
    bodyContent = (
      <tr>
        <td
          className="base-table__state-cell"
          colSpan={columns.length + (selectionEnabled ? 1 : 0)}
        >
          {emptyMessage}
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
              <label className="base-table__checkbox-wrap">
                <input
                  type="checkbox"
                  className="base-table__checkbox"
                  checked={isSelected}
                  onChange={() => handleToggleRow(rowId)}
                  aria-label={`Select row ${rowId}`}
                />
              </label>
            </td>
          ) : null}
          {columns.map((column) => {
            const value = getBaseTableCellValue(row, column)

            return (
              <td
                key={column.id}
                className={joinClassNames(
                  'base-table__cell',
                  column.align && `base-table__cell--align-${column.align}`,
                  column.className,
                )}
              >
                {column.cell
                  ? column.cell({ row, value })
                  : value == null || value === ''
                    ? '—'
                    : String(value)}
              </td>
            )
          })}
        </tr>
      )
    })
  }

  return (
    <div className={joinClassNames('base-table', className)}>
      <div className="base-table__scroll">
        <table className="base-table__grid" aria-label={ariaLabel}>
          <thead className="base-table__head">
            <tr className="base-table__head-row">
              {selectionEnabled ? (
                <th
                  scope="col"
                  className="base-table__head-cell base-table__head-cell--selection"
                >
                  <label className="base-table__checkbox-wrap">
                    <input
                      type="checkbox"
                      className="base-table__checkbox"
                      checked={allSelected}
                      ref={(input) => {
                        if (input) {
                          input.indeterminate = someSelected && !allSelected
                        }
                      }}
                      onChange={handleToggleAllRows}
                      aria-label="Select all rows"
                    />
                  </label>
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
                      column.align && `base-table__head-cell--align-${column.align}`,
                      column.sortable && 'base-table__head-cell--sortable',
                    )}
                  >
                    {column.sortable && onSortChange ? (
                      <button
                        type="button"
                        className="base-table__sort-button"
                        onClick={() => handleHeaderSort(column.id, column.sortable)}
                      >
                        <span>{column.header}</span>
                        <SortIcon columnId={column.id} sort={sort} />
                      </button>
                    ) : (
                      column.header
                    )}
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody className="base-table__body">{bodyContent}</tbody>
        </table>
      </div>
    </div>
  )
}
