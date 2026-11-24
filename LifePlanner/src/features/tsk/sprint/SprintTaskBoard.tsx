import { useEffect, useMemo, useState } from 'react'
import { ArrowUpRight, Check, CheckCircle2, PanelRight } from 'lucide-react'
import { BaseTableFiltersPanel } from '@/components/structures/table/layout/panels/filters/BaseTableFiltersPanel'
import { BaseTableGroupsPanel } from '@/components/structures/table/layout/panels/groups/BaseTableGroupsPanel'
import { BaseDataView } from '@/components/structures/dataview/core/BaseDataView'
import { BaseDataViewBulkBar } from '@/components/structures/dataview/layout/bulk/BaseDataViewBulkBar'
import { BaseDataViewHeader } from '@/components/structures/dataview/layout/header/core/BaseDataViewHeader'
import { BaseDataViewPresentationRenderer } from '@/components/structures/dataview/core/BaseDataViewPresentationRenderer'
import { TskQuickFilter } from '@/components/modules/tsk/dropdown/TskQuickFilter'
import { SprintPriorityBadge } from '@/features/tsk/sprint/SprintFieldBadge'
import { SprintPriorityIcon } from '@/features/tsk/sprint/SprintPriorityIcon'
import { TaskDueLabel } from '@/features/tsk/task/TaskDueLabel'
import { TaskRecord } from '@/features/tsk/task/TaskRecord'
import { TaskStatusBadge } from '@/features/tsk/task/TaskStatusBadge'
import { SprintTaskGroupedList } from '@/features/tsk/sprint/SprintTaskGroupedList'
import { TaskStatusIcon } from '@/features/tsk/task/TaskStatusIcon'
import { tskDispatcher } from '@/shared/api/modules/tsk/dispatcher/TskDispatcher'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { EnumModuleSystem, getModuleDefinition } from '@/shared/enums/app/core/module/EnumModuleSystem'
import {
  EnumSprintPriority,
  EnumSprintPriorityRegistry,
  getSprintPriorityList,
  isSprintPriority,
} from '@/shared/enums/app/modules/tsk/EnumSprintPriority'
import {
  EnumTaskStatus,
  EnumTaskStatusRegistry,
  getTaskStatusList,
} from '@/shared/enums/app/modules/tsk/EnumTaskStatus'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { useSprintTasks } from '@/shared/hooks/modules/tsk/sprint/useSprintTasks'
import { useTaskFinish } from '@/shared/hooks/modules/tsk/task/useTaskFinish'
import { useTaskReopen } from '@/shared/hooks/modules/tsk/task/useTaskReopen'
import type { WebServiceFilterStructureDataType } from '@/shared/types/api/core/structures/WebServiceFilterFieldDefinitionType'
import type { ResponseFinishTaskType } from '@/shared/types/api/modules/tsk/task/webServiceFinishTask/structures/ResponseFinishTaskType'
import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'
import type { BaseTableFilterValues } from '@/shared/types/app/components/structures/table/layout/panels/filters/BaseTableFiltersPanelTypes'
import type { BaseDataViewPresentation } from '@/shared/types/app/components/structures/dataview/BaseDataViewTypes'
import type { BaseTableColumnDefinition } from '@/shared/types/app/components/structures/table/core/BaseTableColumnDefinition'
import { resolveBaseTableToggleRowSelection } from '@/shared/utils/components/structures/table/core/baseTableHelpers'
import { hasActiveBaseTableFilterValues } from '@/shared/utils/components/structures/table/layout/panels/filters/baseTableFilterValueHelpers'
import { resolveGroupColumnPresentation } from '@/shared/utils/components/structures/table/core/baseTableRowGroupingHelpers'
import {
  SPRINT_TASK_GROUP_PRIORITY,
  SPRINT_TASK_GROUP_STATUS,
  sprintTaskGroupSortOrder,
} from '@/shared/utils/modules/tsk/sprint/sprintTaskBoardHelpers'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 23/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Sprint task collection. The list opens grouped by status. The filter drawer uses the task filter structure.
 */

const PRESENTATIONS: readonly BaseDataViewPresentation[] = ['list', 'cards']

const SPRINT_FILTER_FIELD = 'sprint'

export type SprintTaskBoardProps = {
  readonly sprintId: number
  readonly now: Date
  readonly sprintName: string
  readonly onOpen: (task: ResponseGetTaskRowType) => void
  readonly onTaskReplaced?: (task: ResponseFinishTaskType) => void
}

export function SprintTaskBoard({
  sprintId,
  now,
  sprintName,
  onOpen,
  onTaskReplaced,
}: SprintTaskBoardProps) {
  const dictionary = useAppDictionary()
  const module = getModuleDefinition(EnumModuleSystem.TASKS)
  const [presentation, setPresentation] = useState<BaseDataViewPresentation>('list')
  const [groupColumnIds, setGroupColumnIds] = useState<readonly string[]>([SPRINT_TASK_GROUP_STATUS])
  const [query, setQuery] = useState('')
  const [selectedRowIds, setSelectedRowIds] = useState<readonly string[]>([])
  const [filterStructure, setFilterStructure] = useState<WebServiceFilterStructureDataType | null>(null)
  const [structureLoading, setStructureLoading] = useState(true)
  const [draftFilters, setDraftFilters] = useState<BaseTableFilterValues>({})
  const [appliedFilters, setAppliedFilters] = useState<BaseTableFilterValues>({})
  const { tasks, loading, replace } = useSprintTasks(sprintId, appliedFilters)
  const entityFilters = useMemo(
    () => (filterStructure?.entityFilters ?? []).filter((field) => field.name !== SPRINT_FILTER_FIELD),
    [filterStructure],
  )

  useEffect(() => {
    const abortController = new AbortController()
    let isActive = true

    void tskDispatcher
      .getTaskFilterStructure({ currentPage: 1, recordsPerPage: 1 }, { signal: abortController.signal })
      .then((result) => {
        if (isActive) {
          setFilterStructure(result.data)
        }
      })
      .catch(() => {
        if (isActive) {
          setFilterStructure(null)
        }
      })
      .finally(() => {
        if (isActive) {
          setStructureLoading(false)
        }
      })

    return () => {
      isActive = false
      abortController.abort()
    }
  }, [])

  function handleTaskReplaced(task: ResponseFinishTaskType) {
    replace(task)
    onTaskReplaced?.(task)
  }

  const { finish, finishing } = useTaskFinish(handleTaskReplaced)
  const { reopen } = useTaskReopen(handleTaskReplaced)
  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase()

    if (needle === '') {
      return tasks
    }

    return tasks.filter((task) => task.title.toLowerCase().includes(needle))
  }, [query, tasks])
  const filtersActive = hasActiveBaseTableFilterValues(appliedFilters)
  const searching = query.trim() !== ''
  const emptyMessage =
    !filtersActive && !searching
      ? dictionary(EnumAppDictionary.tsk.SPRINT_TASKS_EMPTY)
      : filtersActive && searching
        ? dictionary(EnumAppDictionary.tsk.SPRINT_TASKS_NO_RESULT)
        : filtersActive
          ? dictionary(EnumAppDictionary.tsk.SPRINT_TASKS_NO_FILTER)
          : dictionary(EnumAppDictionary.tsk.SPRINT_TASKS_NO_MATCH)
  const openLabel = dictionary(EnumAppDictionary.tsk.SPRINT_DETAILS)
  const finishLabel = dictionary(EnumAppDictionary.tsk.TASK_FINISH)
  const reopenLabel = dictionary(EnumAppDictionary.tsk.TASK_REOPEN)
  const groupColumns = useMemo<readonly BaseTableColumnDefinition[]>(
    () => [
      {
        id: SPRINT_TASK_GROUP_STATUS,
        accessorKey: SPRINT_TASK_GROUP_STATUS,
        header: dictionary(EnumAppDictionary.tsk.TASK_STATUS),
      },
      {
        id: SPRINT_TASK_GROUP_PRIORITY,
        accessorKey: SPRINT_TASK_GROUP_PRIORITY,
        header: dictionary(EnumAppDictionary.tsk.TASK_PRIORITY),
      },
    ],
    [dictionary],
  )
  const activeGroups = useMemo(
    () =>
      groupColumnIds.flatMap((id) => {
        const column = groupColumns.find((item) => item.id === id)

        if (column == null) {
          return []
        }

        return [
          {
            id: column.id,
            accessorKey: column.accessorKey as 'status' | 'priority',
            header: column.header ?? column.id,
            presentation: resolveGroupColumnPresentation(column.id, groupColumns),
            sortOrder: sprintTaskGroupSortOrder(column.id),
          },
        ]
      }),
    [groupColumnIds, groupColumns],
  )
  function taskActions(task: ResponseGetTaskRowType) {
    return [
      {
        id: 'open',
        label: openLabel,
        icon: <PanelRight size={16} strokeWidth={2} aria-hidden="true" />,
        onSelect: () => onOpen(task),
      },
      task.status === EnumTaskStatus.FINISHED
        ? {
            id: 'reopen',
            label: reopenLabel,
            icon: <CheckCircle2 size={16} strokeWidth={2} aria-hidden="true" />,
            onSelect: () => {
              void reopen(task)
            },
          }
        : {
            id: 'finish',
            label: finishLabel,
            icon: <Check size={16} strokeWidth={2} aria-hidden="true" />,
            onSelect: () => {
              void finish([task])
            },
          },
    ]
  }

  function renderTaskRow(row: ResponseGetTaskRowType) {
    const done = row.status === EnumTaskStatus.FINISHED

    return (
      <div className="sprint-task-board__row">
        <button
          type="button"
          className={joinClassNames('sprint-task-board__check', done && 'is-done')}
          aria-pressed={done}
          aria-label={dictionary(
            done ? EnumAppDictionary.tsk.TASK_REOPEN_NAMED : EnumAppDictionary.tsk.TASK_FINISH_NAMED,
            { name: row.title },
          )}
          disabled={row.status === EnumTaskStatus.CANCELLED || finishing}
          onClick={(event) => {
            event.stopPropagation()
            if (done) {
              void reopen(row)
            } else {
              void finish([row])
            }
          }}
        >
          <Check size={12} strokeWidth={3} aria-hidden="true" />
        </button>
        <span
          className={joinClassNames(
            'sprint-task-board__title',
            done && 'is-done',
            row.status === EnumTaskStatus.CANCELLED && 'is-muted',
          )}
        >
          {row.title}
        </span>
        <TaskStatusBadge status={row.status} />
        <SprintPriorityBadge priority={row.priority} />
        <TaskDueLabel status={row.status} dueDate={row.dueDate} now={now} hideEmpty />
        <span className="sprint-task-board__go">
          {dictionary(EnumAppDictionary.tsk.SPRINT_TASK_GO)}
          <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
        </span>
      </div>
    )
  }

  function applyFilters(next: BaseTableFilterValues) {
    const cleaned: BaseTableFilterValues = {}

    for (const [field, values] of Object.entries(next)) {
      if (field === SPRINT_FILTER_FIELD) {
        continue
      }

      const kept = values.filter((value) => value.trim() !== '')
      if (kept.length > 0) {
        cleaned[field] = kept
      }
    }

    setDraftFilters(cleaned)
    setAppliedFilters(cleaned)
  }

  function setQuickFilter(field: 'status' | 'priority', values: readonly string[]) {
    const next = { ...appliedFilters }

    if (values.length === 0) {
      delete next[field]
    } else {
      next[field] = values
    }

    applyFilters(next)
  }

  function renderFilters() {
    return (
      <>
        <TskQuickFilter
          label={dictionary(EnumAppDictionary.tsk.TASK_STATUS)}
          value={appliedFilters.status ?? []}
          options={getTaskStatusList().map((status) => ({
            id: status.id,
            label: dictionary(EnumTaskStatusRegistry[status.id].label),
            tone: status.id.toLowerCase().replace(/_/g, '-'),
            icon: <TaskStatusIcon status={status.id} />,
          }))}
          onChange={(next) => setQuickFilter('status', next)}
        />
        <TskQuickFilter
          label={dictionary(EnumAppDictionary.tsk.TASK_PRIORITY)}
          value={appliedFilters.priority ?? []}
          options={getSprintPriorityList().map((priority) => ({
            id: priority.id,
            label: dictionary(EnumSprintPriorityRegistry[priority.id].label),
            tone: priority.id.toLowerCase(),
            icon: <SprintPriorityIcon priority={priority.id} />,
          }))}
          onChange={(next) => setQuickFilter('priority', next.filter(isSprintPriority))}
        />
      </>
    )
  }

  return (
    <BaseDataView
      className="sprint-task-board"
      presentation={presentation}
      accentColor={module.accentColor}
      filtersPanel={
        <BaseTableFiltersPanel
          entityFilters={entityFilters}
          dateFilters={filterStructure?.dateFilters ?? []}
          values={draftFilters}
          onValuesChange={setDraftFilters}
          onApply={() => applyFilters(draftFilters)}
          onClear={() => applyFilters({})}
          loading={loading}
          structureLoading={structureLoading}
        />
      }
      filtersPanelTitle={dictionary(EnumAppDictionary.structures.DATAVIEW_APPLY_FILTERS)}
      groupsPanel={
        <BaseTableGroupsPanel
          columns={groupColumns}
          icons={{
            [SPRINT_TASK_GROUP_STATUS]: <TaskStatusIcon status={EnumTaskStatus.IN_PROGRESS} />,
            [SPRINT_TASK_GROUP_PRIORITY]: <SprintPriorityIcon priority={EnumSprintPriority.MEDIUM} />,
          }}
          selectedGroupColumnIds={groupColumnIds}
          onSelectedGroupColumnIdsChange={setGroupColumnIds}
        />
      }
      groupsPanelTitle={dictionary(EnumAppDictionary.structures.DATAVIEW_GROUP_FIELD)}
      header={
        <BaseDataViewHeader
          title=""
          toolbarAlign="start"
          quickFilter={renderFilters()}
          search={{
            value: query,
            onChange: setQuery,
            placeholder: dictionary(EnumAppDictionary.tsk.TASK_SEARCH),
          }}
          presentation={presentation}
          presentations={PRESENTATIONS}
          onPresentationChange={setPresentation}
          hasActiveGroups={groupColumnIds.length > 0}
        />
      }
      body={
        <div className="sprint-task-board__body">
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
                  label: finishLabel,
                  icon: <Check size={16} strokeWidth={2} aria-hidden="true" />,
                  disabled: finishing,
                  onSelect: () => {
                    void finish(tasks.filter((task) => selectedRowIds.includes(String(task.id)))).then(() => {
                      setSelectedRowIds([])
                    })
                  },
                },
              ]}
              onClear={() => setSelectedRowIds([])}
            />
          ) : null}
          {presentation === 'list' && activeGroups.length > 0 ? (
            <SprintTaskGroupedList
              loading={loading}
              data={visible}
              emptyMessage={emptyMessage}
              ariaLabel={dictionary(EnumAppDictionary.tsk.SPRINT_TASKS)}
              levels={activeGroups}
              getRowId={(row) => String(row.id)}
              onRowActivate={({ row }) => onOpen(row)}
              renderRow={({ row }) => renderTaskRow(row)}
            />
          ) : (
          <BaseDataViewPresentationRenderer
            presentation={presentation}
            list={{
              data: visible,
              loading,
              emptyMessage,
              getRowId: (row) => String(row.id),
              'aria-label': dictionary(EnumAppDictionary.tsk.SPRINT_TASKS),
              onRowActivate: ({ row }) => onOpen(row),
              renderRow: ({ row }) => renderTaskRow(row),
            }}
            cards={{
              data: visible,
              loading,
              emptyMessage,
              getRowId: (row) => String(row.id),
              'aria-label': dictionary(EnumAppDictionary.tsk.SPRINT_TASKS),
              renderCard: ({ row }) => (
                <TaskRecord
                  task={row}
                  sprintName={sprintName}
                  now={now}
                  selected={selectedRowIds.includes(String(row.id))}
                  onSelectedChange={(checked) =>
                    setSelectedRowIds((current) =>
                      resolveBaseTableToggleRowSelection(current, String(row.id), !checked),
                    )
                  }
                  onOpen={() => onOpen(row)}
                />
              ),
              cardActions: ({ row }) => taskActions(row),
            }}
          />
          )}
        </div>
      }
    />
  )
}
