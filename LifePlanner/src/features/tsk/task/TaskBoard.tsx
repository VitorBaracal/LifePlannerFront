import { useMemo, useState } from 'react'
import { Check, CheckCircle2, PanelRight, Pencil, Trash2 } from 'lucide-react'
import { BaseDataView } from '@/components/structures/dataview/core/BaseDataView'
import { BaseDataViewBulkBar } from '@/components/structures/dataview/layout/bulk/BaseDataViewBulkBar'
import { BaseDataViewPresentationRenderer } from '@/components/structures/dataview/core/BaseDataViewPresentationRenderer'
import { BaseDataViewFooter } from '@/components/structures/dataview/layout/footer/core/BaseDataViewFooter'
import { BaseDataViewHeader } from '@/components/structures/dataview/layout/header/core/BaseDataViewHeader'
import { BaseTableFiltersPanel } from '@/components/structures/table/layout/panels/filters/BaseTableFiltersPanel'
import { BaseTableGroupsPanel } from '@/components/structures/table/layout/panels/groups/BaseTableGroupsPanel'
import { SprintAppliedFilters } from '@/features/tsk/sprint/SprintAppliedFilters'
import { SprintPriorityBadge } from '@/features/tsk/sprint/SprintFieldBadge'
import { SprintPriorityIcon } from '@/features/tsk/sprint/SprintPriorityIcon'
import { TskQuickFilter } from '@/components/modules/tsk/dropdown/TskQuickFilter'
import { SprintSortMenu } from '@/features/tsk/sprint/SprintSortMenu'
import { TaskDueLabel } from '@/features/tsk/task/TaskDueLabel'
import { TaskRecord } from '@/features/tsk/task/TaskRecord'
import { TaskStatusBadge } from '@/features/tsk/task/TaskStatusBadge'
import { TaskStatusIcon } from '@/features/tsk/task/TaskStatusIcon'
import type { PaginationResponse } from '@/shared/api/core/structures/PaginationResponse'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import {
  EnumModuleSystem,
  getModuleDefinition,
} from '@/shared/enums/app/core/module/EnumModuleSystem'
import {
  EnumSprintPriority,
  EnumSprintPriorityRegistry,
  getSprintPriorityList,
  isSprintPriority,
  type SprintPriority,
} from '@/shared/enums/app/modules/tsk/EnumSprintPriority'
import {
  EnumTaskStatus,
  EnumTaskStatusRegistry,
  getTaskStatusList,
  isTaskStatus,
  type TaskStatus,
} from '@/shared/enums/app/modules/tsk/EnumTaskStatus'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { useTaskFinish } from '@/shared/hooks/modules/tsk/task/useTaskFinish'
import type { WebServiceFilterStructureDataType } from '@/shared/types/api/core/structures/WebServiceFilterFieldDefinitionType'
import type { ResponseGetSprintRowType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/types/ResponseGetSprintRowType'
import type { ResponseFinishTaskType } from '@/shared/types/api/modules/tsk/task/webServiceFinishTask/structures/ResponseFinishTaskType'
import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'
import type { BaseDataViewPresentation } from '@/shared/types/app/components/structures/dataview/BaseDataViewTypes'
import type { BaseTableColumnDef, BaseTableSortState } from '@/shared/types/app/components/structures/table/core/BaseTableTypes'
import type { BaseTableFilterValues } from '@/shared/types/app/components/structures/table/layout/panels/filters/BaseTableFiltersPanelTypes'
import { resolveBaseTableToggleRowSelection } from '@/shared/utils/components/structures/table/core/baseTableHelpers'
import { buildTaskAppliedFilterChips } from '@/shared/utils/modules/tsk/task/buildTaskAppliedFilterChips'
import { TaskSortColumn } from '@/shared/utils/modules/tsk/task/sortTaskRows'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Task collection. Cards and the table share search, quick filters, sort, groups, and record actions.
 */

const TASK_PRESENTATIONS: readonly BaseDataViewPresentation[] = ['cards', 'table']

const GROUPABLE_COLUMN_IDS = new Set<string>([TaskSortColumn.STATUS, TaskSortColumn.PRIORITY])

const TASK_COUNT_LABELS = {
  one: EnumAppDictionary.tsk.TASK_COUNT_ONE,
  many: EnumAppDictionary.tsk.TASK_COUNT_MANY,
  ofOne: EnumAppDictionary.tsk.TASK_COUNT_OF_ONE,
  ofMany: EnumAppDictionary.tsk.TASK_COUNT_OF_MANY,
}

export type TaskBoardProps = {
  readonly presentation: BaseDataViewPresentation
  readonly rows: readonly ResponseGetTaskRowType[]
  readonly columns: readonly BaseTableColumnDef<ResponseGetTaskRowType>[]
  readonly loading: boolean
  readonly searchQuery: string
  readonly sort: BaseTableSortState | null
  readonly pagination: PaginationResponse | null
  readonly pageSize: number
  readonly now: Date
  readonly sprints: readonly ResponseGetSprintRowType[]
  readonly sprintNames: ReadonlyMap<number, string>
  readonly filterStructure: WebServiceFilterStructureDataType | null
  readonly structureLoading: boolean
  readonly draftFilters: BaseTableFilterValues
  readonly appliedFilters: BaseTableFilterValues
  readonly collectionTotal: number | null
  readonly statusFilter: readonly TaskStatus[]
  readonly priorityFilter: readonly SprintPriority[]
  readonly sprintFilter: readonly string[]
  readonly selectedRowIds: readonly string[]
  readonly onPresentationChange: (presentation: BaseDataViewPresentation) => void
  readonly onSearchChange: (value: string) => void
  readonly onSortChange: (sort: BaseTableSortState | null) => void
  readonly onPageChange: (page: number) => void
  readonly onPageSizeChange: (pageSize: number) => void
  readonly onDraftFiltersChange: (values: BaseTableFilterValues) => void
  readonly onApplyFilters: () => void
  readonly onClearFilters: () => void
  readonly onStatusFilterChange: (statuses: readonly TaskStatus[]) => void
  readonly onPriorityFilterChange: (priorities: readonly SprintPriority[]) => void
  readonly onSprintFilterChange: (sprints: readonly string[]) => void
  readonly onClearAppliedFilter: (field: string) => void
  readonly onSelectedRowIdsChange: (ids: readonly string[]) => void
  readonly onTaskFinished: (task: ResponseFinishTaskType) => void
  readonly onCreate: () => void
  readonly onOpen: (task: ResponseGetTaskRowType) => void
  readonly onEdit: (task: ResponseGetTaskRowType) => void
  readonly onDelete: (task: ResponseGetTaskRowType) => void
}

export function TaskBoard({
  presentation,
  rows,
  columns,
  loading,
  searchQuery,
  sort,
  pagination,
  pageSize,
  now,
  sprints,
  sprintNames,
  filterStructure,
  structureLoading,
  draftFilters,
  appliedFilters,
  collectionTotal,
  statusFilter,
  priorityFilter,
  sprintFilter,
  selectedRowIds,
  onPresentationChange,
  onSearchChange,
  onSortChange,
  onPageChange,
  onPageSizeChange,
  onDraftFiltersChange,
  onApplyFilters,
  onClearFilters,
  onStatusFilterChange,
  onPriorityFilterChange,
  onSprintFilterChange,
  onClearAppliedFilter,
  onSelectedRowIdsChange,
  onTaskFinished,
  onCreate,
  onOpen,
  onEdit,
  onDelete,
}: TaskBoardProps) {
  const dictionary = useAppDictionary()
  const module = getModuleDefinition(EnumModuleSystem.TASKS)
  const emptyMessage = dictionary(EnumAppDictionary.tsk.TASK_LIST_EMPTY)
  const openLabel = dictionary(EnumAppDictionary.tsk.SPRINT_DETAILS)
  const editLabel = dictionary(EnumAppDictionary.tsk.SPRINT_EDIT)
  const finishLabel = dictionary(EnumAppDictionary.tsk.TASK_FINISH)
  const deleteLabel = dictionary(EnumAppDictionary.tsk.SPRINT_DELETE)
  const [groupColumnIds, setGroupColumnIds] = useState<readonly string[]>([])
  const { finish, finishing } = useTaskFinish(onTaskFinished)

  const tableColumns = useMemo(() => {
    const byId = new Map(columns.map((column) => [column.id, column]))
    const title = byId.get('title')
    const status = byId.get('status')
    const priority = byId.get('priority')
    const sprint = byId.get('sprint')
    const due = byId.get('dueDate')

    return [
      title == null
        ? null
        : {
            ...title,
            header: dictionary(EnumAppDictionary.tsk.TASK_TITLE),
            widthPercent: 32,
            cell: ({ row }: { readonly row: ResponseGetTaskRowType }) => (
              <button type="button" className="sprint-record__name" onClick={() => onOpen(row)}>
                {row.title}
              </button>
            ),
          },
      status == null
        ? null
        : {
            ...status,
            header: dictionary(EnumAppDictionary.tsk.TASK_STATUS),
            widthPercent: 16,
            cell: ({ value }: { readonly value: unknown }) => (
              <TaskStatusBadge status={value == null ? '' : String(value)} />
            ),
          },
      priority == null
        ? null
        : {
            ...priority,
            header: dictionary(EnumAppDictionary.tsk.TASK_PRIORITY),
            widthPercent: 14,
            cell: ({ value }: { readonly value: unknown }) => (
              <SprintPriorityBadge priority={value == null ? '' : String(value)} />
            ),
          },
      sprint == null
        ? null
        : {
            ...sprint,
            header: dictionary(EnumAppDictionary.tsk.TASK_SPRINT),
            widthPercent: 20,
            cell: ({ row }: { readonly row: ResponseGetTaskRowType }) => (
              <span className="task-table__sprint">{sprintNames.get(row.sprint) ?? '—'}</span>
            ),
          },
      due == null
        ? null
        : {
            ...due,
            header: dictionary(EnumAppDictionary.tsk.TASK_DUE_DATE),
            widthPercent: 18,
            cell: ({ row }: { readonly row: ResponseGetTaskRowType }) => (
              <TaskDueLabel status={row.status} dueDate={row.dueDate} now={now} />
            ),
          },
    ].filter((column) => column != null)
  }, [columns, dictionary, now, onOpen, sprintNames])

  const groupColumns = useMemo(
    () =>
      tableColumns.flatMap((column) => {
        if (column.accessorKey == null || !GROUPABLE_COLUMN_IDS.has(column.id)) {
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

  async function finishSelection() {
    const finishedIds = new Set(
      (await finish(rows.filter((row) => selectedRowIds.includes(String(row.id))))).map(String),
    )
    const remaining = selectedRowIds.filter(
      (id) =>
        !finishedIds.has(id) &&
        rows.some((row) => String(row.id) === id && row.status !== EnumTaskStatus.FINISHED),
    )
    onSelectedRowIdsChange(remaining)
  }

  function rowActions(row: ResponseGetTaskRowType) {
    return row.status === EnumTaskStatus.FINISHED
      ? []
      : [
          {
            id: 'finish',
            label: finishLabel,
            icon: <CheckCircle2 size={16} strokeWidth={2} aria-hidden="true" />,
            onSelect: () => {
              void finish([row])
            },
          },
        ]
  }

  const filterChips = buildTaskAppliedFilterChips(appliedFilters, dictionary, sprintNames)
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
                label={dictionary(EnumAppDictionary.tsk.TASK_STATUS)}
                value={statusFilter}
                options={getTaskStatusList().map((status) => ({
                  id: status.id,
                  label: dictionary(EnumTaskStatusRegistry[status.id].label),
                  tone: status.id.toLowerCase().replace(/_/g, '-'),
                  icon: <TaskStatusIcon status={status.id} />,
                }))}
                onChange={(next) => onStatusFilterChange(next.filter(isTaskStatus))}
              />
              <TskQuickFilter
                label={dictionary(EnumAppDictionary.tsk.TASK_PRIORITY)}
                value={priorityFilter}
                options={getSprintPriorityList().map((priority) => ({
                  id: priority.id,
                  label: dictionary(EnumSprintPriorityRegistry[priority.id].label),
                  tone: priority.id.toLowerCase(),
                  icon: <SprintPriorityIcon priority={priority.id} />,
                }))}
                onChange={(next) => onPriorityFilterChange(next.filter(isSprintPriority))}
              />
              {sprints.length > 0 ? (
                <TskQuickFilter
                  label={dictionary(EnumAppDictionary.tsk.TASK_SPRINT)}
                  value={sprintFilter}
                  options={sprints.map((sprint) => ({ id: String(sprint.id), label: sprint.name }))}
                  onChange={onSprintFilterChange}
                />
              ) : null}
              <SprintSortMenu
                sort={sort}
                columns={[
                  { id: TaskSortColumn.TITLE, label: dictionary(EnumAppDictionary.tsk.TASK_TITLE) },
                  { id: TaskSortColumn.DUE_DATE, label: dictionary(EnumAppDictionary.tsk.TASK_DUE_DATE) },
                  { id: TaskSortColumn.PRIORITY, label: dictionary(EnumAppDictionary.tsk.TASK_PRIORITY) },
                  { id: TaskSortColumn.STATUS, label: dictionary(EnumAppDictionary.tsk.TASK_STATUS) },
                  { id: TaskSortColumn.SPRINT, label: dictionary(EnumAppDictionary.tsk.TASK_SPRINT) },
                  { id: TaskSortColumn.CREATED_AT, label: dictionary(EnumAppDictionary.tsk.SPRINT_CREATED_AT) },
                ]}
                onChange={(next) => onSortChange(next)}
              />
            </>
          }
          search={{
            value: searchQuery,
            onChange: onSearchChange,
            placeholder: dictionary(EnumAppDictionary.tsk.TASK_SEARCH),
          }}
          presentation={presentation}
          presentations={TASK_PRESENTATIONS}
          onPresentationChange={onPresentationChange}
          hasActiveGroups={groupColumnIds.length > 0}
          primaryActionLabel={dictionary(EnumAppDictionary.tsk.QUICK_NEW_TASK)}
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
                  disabled: finishing,
                  onSelect: () => {
                    void finishSelection()
                  },
                },
              ]}
              onClear={() => onSelectedRowIdsChange([])}
            />
          ) : (
            <SprintAppliedFilters
              count={resultCount}
              total={resultTotal}
              countLabels={TASK_COUNT_LABELS}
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
              'aria-label': dictionary(EnumAppDictionary.tsk.PAGE_TASKS),
              actions: {
                items: (context) => [
                  { id: 'open', label: openLabel, onClick: () => onOpen(context.row) },
                  { id: 'edit', label: editLabel, onClick: () => onEdit(context.row) },
                  ...rowActions(context.row).map((action) => ({
                    id: action.id,
                    label: action.label,
                    onClick: action.onSelect,
                  })),
                  { id: 'delete', label: deleteLabel, onClick: () => onDelete(context.row) },
                ],
              },
            }}
            cards={{
              data: rows,
              loading,
              emptyMessage,
              getRowId: (row) => String(row.id),
              'aria-label': dictionary(EnumAppDictionary.tsk.PAGE_TASKS),
              renderCard: ({ row }) => (
                <TaskRecord
                  task={row}
                  sprintName={sprintNames.get(row.sprint)}
                  now={now}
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
                ...rowActions(row),
                { type: 'separator', id: 'task-card-separator' },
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
            status: <TaskStatusIcon status={EnumTaskStatus.IN_PROGRESS} />,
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
