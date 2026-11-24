import { useMemo, useState } from 'react'
import { Check, PanelRight, Pencil, Trash2 } from 'lucide-react'
import { BaseDataView } from '@/components/structures/dataview/core/BaseDataView'
import { BaseDataViewBulkBar } from '@/components/structures/dataview/layout/bulk/BaseDataViewBulkBar'
import { BaseDataViewPresentationRenderer } from '@/components/structures/dataview/core/BaseDataViewPresentationRenderer'
import { BaseDataViewFooter } from '@/components/structures/dataview/layout/footer/core/BaseDataViewFooter'
import { BaseDataViewHeader } from '@/components/structures/dataview/layout/header/core/BaseDataViewHeader'
import { BaseTableFiltersPanel } from '@/components/structures/table/layout/panels/filters/BaseTableFiltersPanel'
import { BaseTableGroupsPanel } from '@/components/structures/table/layout/panels/groups/BaseTableGroupsPanel'
import { tskDispatcher } from '@/shared/api/modules/tsk/dispatcher/TskDispatcher'
import { EnumToastRegistry } from '@/shared/enums/app/core/toast/EnumToastRegistry'
import { toastManager } from '@/shared/core/toast/ToastManagerInstance'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import {
  EnumModuleSystem,
  getModuleDefinition,
} from '@/shared/enums/app/core/module/EnumModuleSystem'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { useAppLanguage } from '@/shared/hooks/app/useAppLanguage'
import type { PaginationResponse } from '@/shared/api/core/structures/PaginationResponse'
import type { BaseDataViewPresentation } from '@/shared/types/app/components/structures/dataview/BaseDataViewTypes'
import type { BaseTableColumnDef, BaseTableSortState } from '@/shared/types/app/components/structures/table/core/BaseTableTypes'
import type { ResponseGetSprintRowType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/types/ResponseGetSprintRowType'
import type { WebServiceFilterStructureDataType } from '@/shared/types/api/core/structures/WebServiceFilterFieldDefinitionType'
import type { BaseTableFilterValues } from '@/shared/types/app/components/structures/table/layout/panels/filters/BaseTableFiltersPanelTypes'
import {
  EnumSprintPriority,
  EnumSprintPriorityRegistry,
  getSprintPriorityList,
  isSprintPriority,
  type SprintPriority,
} from '@/shared/enums/app/modules/tsk/EnumSprintPriority'
import {
  EnumSprintStatus,
  EnumSprintStatusRegistry,
  getSprintStatusList,
  isSprintStatus,
  type SprintStatus,
} from '@/shared/enums/app/modules/tsk/EnumSprintStatus'
import { resolveBaseTableToggleRowSelection } from '@/shared/utils/components/structures/table/core/baseTableHelpers'
import { buildSprintAppliedFilterChips } from '@/shared/utils/modules/tsk/sprint/buildSprintAppliedFilterChips'
import { formatSprintPeriod, formatSprintTablePeriod } from '@/shared/utils/modules/tsk/sprint/formatSprintDate'
import {
  resolveSprintProgress,
  resolveSprintProgressTone,
  type SprintProgress,
} from '@/shared/utils/modules/tsk/sprint/resolveSprintProgress'
import {
  SprintPriorityBadge,
  SprintStatusBadge,
} from '@/features/tsk/sprint/SprintFieldBadge'
import { SprintProgressBar } from '@/features/tsk/sprint/SprintProgressBar'
import { SprintAppliedFilters } from '@/features/tsk/sprint/SprintAppliedFilters'
import { SprintPriorityIcon } from '@/features/tsk/sprint/SprintPriorityIcon'
import { TskQuickFilter } from '@/components/modules/tsk/dropdown/TskQuickFilter'
import { SprintStatusIcon } from '@/features/tsk/sprint/SprintStatusIcon'
import { SprintRecord } from '@/features/tsk/sprint/SprintRecord'
import { SprintSortMenu } from '@/features/tsk/sprint/SprintSortMenu'

/**
 * Created at: 15/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Sprint collection. Cards and the table share search, filters, groups, and record actions.
 */

const SPRINT_PRESENTATIONS: readonly BaseDataViewPresentation[] = ['cards', 'table']

export type SprintBoardProps = {
  readonly presentation: BaseDataViewPresentation
  readonly rows: readonly ResponseGetSprintRowType[]
  readonly columns: readonly BaseTableColumnDef<ResponseGetSprintRowType>[]
  readonly loading: boolean
  readonly searchQuery: string
  readonly sort: BaseTableSortState | null
  readonly pagination: PaginationResponse | null
  readonly pageSize: number
  readonly onPresentationChange: (presentation: BaseDataViewPresentation) => void
  readonly onSearchChange: (value: string) => void
  readonly onSortChange: (sort: BaseTableSortState | null) => void
  readonly onPageChange: (page: number) => void
  readonly onPageSizeChange: (pageSize: number) => void
  readonly progressById: ReadonlyMap<number, SprintProgress>
  readonly filterStructure: WebServiceFilterStructureDataType | null
  readonly structureLoading: boolean
  readonly draftFilters: BaseTableFilterValues
  readonly onDraftFiltersChange: (values: BaseTableFilterValues) => void
  readonly onApplyFilters: () => void
  readonly onClearFilters: () => void
  readonly appliedFilters: BaseTableFilterValues
  readonly collectionTotal: number | null
  readonly statusFilter: readonly SprintStatus[]
  readonly priorityFilter: readonly SprintPriority[]
  readonly onStatusFilterChange: (statuses: readonly SprintStatus[]) => void
  readonly onPriorityFilterChange: (priorities: readonly SprintPriority[]) => void
  readonly onClearAppliedFilter: (field: string) => void
  readonly selectedRowIds: readonly string[]
  readonly onSelectedRowIdsChange: (ids: readonly string[]) => void
  readonly onSprintReplaced: (sprint: ResponseGetSprintRowType) => void
  readonly onCreate: () => void
  readonly onOpen: (sprint: ResponseGetSprintRowType) => void
  readonly onEdit: (sprint: ResponseGetSprintRowType) => void
  readonly onDelete: (sprint: ResponseGetSprintRowType) => void
}

export function SprintBoard({
  presentation,
  rows,
  columns,
  loading,
  searchQuery,
  sort,
  pagination,
  pageSize,
  onPresentationChange,
  onSearchChange,
  onSortChange,
  onPageChange,
  onPageSizeChange,
  progressById,
  filterStructure,
  structureLoading,
  draftFilters,
  onDraftFiltersChange,
  onApplyFilters,
  onClearFilters,
  appliedFilters,
  collectionTotal,
  statusFilter,
  priorityFilter,
  onStatusFilterChange,
  onPriorityFilterChange,
  onClearAppliedFilter,
  selectedRowIds,
  onSelectedRowIdsChange,
  onSprintReplaced,
  onCreate,
  onOpen,
  onEdit,
  onDelete,
}: SprintBoardProps) {
  const dictionary = useAppDictionary()
  const language = useAppLanguage()
  const module = getModuleDefinition(EnumModuleSystem.TASKS)
  const emptyMessage = dictionary(EnumAppDictionary.tsk.SPRINT_EMPTY)
  const openLabel = dictionary(EnumAppDictionary.tsk.SPRINT_DETAILS)
  const editLabel = dictionary(EnumAppDictionary.tsk.SPRINT_EDIT)
  const deleteLabel = dictionary(EnumAppDictionary.tsk.SPRINT_DELETE)
  const [groupColumnIds, setGroupColumnIds] = useState<readonly string[]>([])
  const [finishingSelection, setFinishingSelection] = useState(false)

  const tableColumns = useMemo(
    () => {
      const byId = new Map(columns.map((column) => [column.id, column]))
      const name = byId.get('name')
      const status = byId.get('status')
      const period = byId.get('dueDate')
      const priority = byId.get('priority')
      const emptyProgress = resolveSprintProgress(0, 0, 0)

      return [
        name == null
          ? null
          : {
              ...name,
              header: dictionary(EnumAppDictionary.tsk.SPRINT_SORT_SPRINT),
              widthPercent: 22,
              cell: ({ row }: { readonly row: ResponseGetSprintRowType }) => (
                <button type="button" className="sprint-record__name" onClick={() => onOpen(row)}>
                  {row.name}
                </button>
              ),
            },
        status == null
          ? null
          : {
              ...status,
              header: dictionary(EnumAppDictionary.tsk.SPRINT_STATUS),
              widthPercent: 16,
              cell: ({ value }: { readonly value: unknown }) => (
                <SprintStatusBadge status={value == null ? '' : String(value)} />
              ),
            },
        priority == null
          ? null
          : {
              ...priority,
              header: dictionary(EnumAppDictionary.tsk.SPRINT_PRIORITY),
              widthPercent: 16,
              cell: ({ value }: { readonly value: unknown }) => (
                <SprintPriorityBadge priority={value == null ? '' : String(value)} />
              ),
            },
        period == null
          ? null
          : {
              ...period,
              header: dictionary(EnumAppDictionary.tsk.SPRINT_SORT_PERIOD),
              widthPercent: 18,
              cell: ({ row }: { readonly row: ResponseGetSprintRowType }) => (
                <span className="sprint-table__period">
                  {formatSprintTablePeriod(row.startDate, row.dueDate, language) || '—'}
                </span>
              ),
            },
        {
          id: 'progress',
          header: dictionary(EnumAppDictionary.tsk.SPRINT_PROGRESS),
          sortable: true,
          widthPercent: 22,
          cell: ({ row }: { readonly row: ResponseGetSprintRowType }) => {
            const progress = progressById.get(row.id) ?? emptyProgress
            return (
              <div className="sprint-table__progress">
                <SprintProgressBar
                  tone={resolveSprintProgressTone(progress, row.status, row.startDate, row.dueDate)}
                  progress={progress}
                />
              </div>
            )
          },
        },
      ].filter((column) => column != null)
    },
    [columns, dictionary, language, onOpen, progressById],
  )

  const groupColumns = useMemo(
    () =>
      tableColumns.flatMap((column) => {
        if (column.accessorKey == null) {
          return []
        }

        return [
          {
            id: column.id,
            accessorKey: column.accessorKey,
            header: typeof column.header === 'string' ? column.header : column.accessorKey,
          },
        ]
      }),
    [tableColumns],
  )

  async function markSelectedFinished() {
    const pending = rows.filter(
      (row) => selectedRowIds.includes(String(row.id)) && row.status !== EnumSprintStatus.FINISHED,
    )

    if (pending.length === 0) {
      onSelectedRowIdsChange([])
      return
    }

    setFinishingSelection(true)
    const finished: ResponseGetSprintRowType[] = []

    try {
      for (const row of pending) {
        const updated = await tskDispatcher.updateSprint({
          id: row.id,
          status: EnumSprintStatus.FINISHED,
        })
        finished.push(updated)
        onSprintReplaced(updated)
      }

      onSelectedRowIdsChange([])
      toastManager.showToast(
        EnumToastRegistry.Success,
        dictionary(EnumAppDictionary.tsk.SPRINT_BULK_FINISHED_TOAST),
        finished.length === 1 ? finished[0].name : String(finished.length),
      )
    } catch {
      const finishedIds = new Set(finished.map((row) => String(row.id)))
      onSelectedRowIdsChange(selectedRowIds.filter((id) => !finishedIds.has(id)))
    } finally {
      setFinishingSelection(false)
    }
  }

  const filterChips = buildSprintAppliedFilterChips(appliedFilters, filterStructure, dictionary)
  const resultCount = searchQuery.trim() === '' ? (pagination?.totalRecords ?? rows.length) : rows.length
  const resultTotal =
    collectionTotal != null
      ? collectionTotal
      : searchQuery.trim() === ''
        ? null
        : (pagination?.totalRecords ?? null)

  return (
    <BaseDataView
      presentation={presentation}
      accentColor={module.accentColor}
      header={
        <BaseDataViewHeader
          title=""
          toolbarAlign="start"
          quickFilter={
            <>
              <TskQuickFilter
                label={dictionary(EnumAppDictionary.tsk.SPRINT_STATUS)}
                value={statusFilter}
                options={getSprintStatusList().map((status) => ({
                  id: status.id,
                  label: dictionary(EnumSprintStatusRegistry[status.id].label),
                  tone: status.id.toLowerCase().replace(/_/g, '-'),
                  icon: <SprintStatusIcon status={status.id} />,
                }))}
                onChange={(next) => onStatusFilterChange(next.filter(isSprintStatus))}
              />
              <TskQuickFilter
                label={dictionary(EnumAppDictionary.tsk.SPRINT_PRIORITY)}
                value={priorityFilter}
                options={getSprintPriorityList().map((priority) => ({
                  id: priority.id,
                  label: dictionary(EnumSprintPriorityRegistry[priority.id].label),
                  tone: priority.id.toLowerCase(),
                  icon: <SprintPriorityIcon priority={priority.id} />,
                }))}
                onChange={(next) => onPriorityFilterChange(next.filter(isSprintPriority))}
              />
              <SprintSortMenu sort={sort} onChange={(next) => onSortChange(next)} />
            </>
          }
          search={{
            value: searchQuery,
            onChange: onSearchChange,
            placeholder: dictionary(EnumAppDictionary.tsk.SPRINT_SEARCH),
          }}
          presentation={presentation}
          presentations={SPRINT_PRESENTATIONS}
          onPresentationChange={onPresentationChange}
          hasActiveGroups={groupColumnIds.length > 0}
          primaryActionLabel={dictionary(EnumAppDictionary.tsk.SPRINT_NEW)}
          onPrimaryActionClick={onCreate}
        />
      }
      body={
        <div className="sprint-board__body">
          {selectedRowIds.length > 0 ? (
            <BaseDataViewBulkBar
              selectedCount={selectedRowIds.length}
              countLabel={dictionary(
                selectedRowIds.length === 1
                  ? EnumAppDictionary.tsk.SPRINT_SELECTED_ONE
                  : EnumAppDictionary.tsk.SPRINT_SELECTED_MANY,
                { count: String(selectedRowIds.length) },
              )}
              actions={[
                {
                  id: 'finish',
                  label: dictionary(EnumAppDictionary.tsk.SPRINT_BULK_FINISH),
                  icon: <Check size={16} strokeWidth={2} aria-hidden="true" />,
                  disabled: finishingSelection,
                  onSelect: () => {
                    void markSelectedFinished()
                  },
                },
              ]}
              onClear={() => onSelectedRowIdsChange([])}
            />
          ) : (
            <SprintAppliedFilters
            count={resultCount}
            total={resultTotal}
            chips={filterChips}
            onRemove={onClearAppliedFilter}
            onClear={() => {
              onClearFilters()
              onSearchChange('')
            }}
          />
          )}
          <BaseDataViewPresentationRenderer
          presentation={presentation}
          table={{
            columns: tableColumns,
            data: rows,
            getRowId: (row) => String(row.id),
            loading,
            emptyMessage,
            sort,
            onSortChange,
            selectedRowIds,
            onSelectedRowIdsChange,
            groupByColumnId: groupColumnIds[0] ?? null,
            groupColumnDefinitions: groupColumns,
            'aria-label': dictionary(EnumAppDictionary.tsk.PAGE_SPRINTS),
            actions: {
              items: (context) => [
                {
                  id: 'open',
                  label: openLabel,
                  onClick: () => onOpen(context.row),
                },
                {
                  id: 'edit',
                  label: editLabel,
                  onClick: () => onEdit(context.row),
                },
                {
                  id: 'delete',
                  label: deleteLabel,
                  onClick: () => onDelete(context.row),
                },
              ],
            },
          }}
          cards={{
            data: rows,
            loading,
            emptyMessage,
            getRowId: (row) => String(row.id),
            'aria-label': dictionary(EnumAppDictionary.tsk.PAGE_SPRINTS),
            renderCard: ({ row }) => (
              <SprintRecord
                sprint={row}
                periodLabel={formatSprintPeriod(row.startDate, row.dueDate, language) || undefined}
                progress={progressById.get(row.id)}
                selected={selectedRowIds.includes(String(row.id))}
                onSelectedChange={(checked) =>
                  onSelectedRowIdsChange(
                    resolveBaseTableToggleRowSelection(selectedRowIds, String(row.id), !checked),
                  )
                }
                onOpen={() => onOpen(row)}
              />
            ),
            cardActions: ({ row }) => [
              {
                id: 'details',
                label: openLabel,
                icon: <PanelRight size={16} strokeWidth={2} aria-hidden="true" />,
                onSelect: () => onOpen(row),
              },
              {
                id: 'edit',
                label: editLabel,
                icon: <Pencil size={16} strokeWidth={2} aria-hidden="true" />,
                onSelect: () => onEdit(row),
              },
              { type: 'separator', id: 'sprint-card-separator' },
              {
                id: 'delete',
                label: deleteLabel,
                icon: <Trash2 size={16} strokeWidth={2} aria-hidden="true" />,
                danger: true,
                onSelect: () => onDelete(row),
              },
            ],
          }}
        />
        </div>
      }
      filtersPanel={
        <BaseTableFiltersPanel
          entityFilters={filterStructure?.entityFilters ?? []}
          dateFilters={filterStructure?.dateFilters ?? []}
          values={draftFilters}
          onValuesChange={onDraftFiltersChange}
          onApply={onApplyFilters}
          onClear={onClearFilters}
          loading={loading}
          structureLoading={structureLoading}
        />
      }
      filtersPanelTitle={dictionary(EnumAppDictionary.structures.DATAVIEW_APPLY_FILTERS)}
      groupsPanel={
        <BaseTableGroupsPanel
          columns={groupColumns}
          icons={{
            status: <SprintStatusIcon status={EnumSprintStatus.IN_PROGRESS} />,
            priority: <SprintPriorityIcon priority={EnumSprintPriority.MEDIUM} />,
          }}
          selectedGroupColumnIds={groupColumnIds}
          onSelectedGroupColumnIdsChange={setGroupColumnIds}
        />
      }
      groupsPanelTitle={dictionary(EnumAppDictionary.structures.DATAVIEW_GROUP_FIELD)}
      footer={
        pagination ? (
          <BaseDataViewFooter
            pagination={pagination}
            pageSize={pageSize}
            onPageChange={onPageChange}
            onPageSizeChange={onPageSizeChange}
          />
        ) : undefined
      }
    />
  )
}
