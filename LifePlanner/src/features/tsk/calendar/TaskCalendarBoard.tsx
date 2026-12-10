import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { CalendarDays, CheckCircle2, ListFilter, Pencil, PanelRight, Plus, Trash2 } from 'lucide-react'
import { BaseButton } from '@/components/core/buttons/BaseButton'
import { BaseIconButton } from '@/components/core/buttons/BaseIconButton'
import { BaseEmptyState } from '@/components/core/emptystate/BaseEmptyState'
import { BaseSearchField } from '@/components/core/inputs/BaseSearchField'
import { BaseSpinner } from '@/components/core/spinner/BaseSpinner'
import { BaseCalendar } from '@/components/structures/calendar/core/BaseCalendar'
import { BaseTableFiltersPanel } from '@/components/structures/table/layout/panels/filters/BaseTableFiltersPanel'
import { TskQuickFilter } from '@/components/modules/tsk/dropdown/TskQuickFilter'
import { SprintAppliedFilters } from '@/features/tsk/sprint/SprintAppliedFilters'
import { SprintPriorityIcon } from '@/features/tsk/sprint/SprintPriorityIcon'
import { TaskCalendarEvent } from '@/features/tsk/calendar/TaskCalendarEvent'
import { TaskStatusIcon } from '@/features/tsk/task/TaskStatusIcon'
import { tskDispatcher } from '@/shared/api/modules/tsk/dispatcher/TskDispatcher'
import { toastManager } from '@/shared/core/toast/ToastManagerInstance'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { EnumToastRegistry } from '@/shared/enums/app/core/toast/EnumToastRegistry'
import {
  EnumModuleSystem,
  getModuleDefinition,
} from '@/shared/enums/app/core/module/EnumModuleSystem'
import {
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
import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'
import type { BaseCalendarOccurrenceChange } from '@/shared/types/app/components/structures/calendar/BaseCalendarTypes'
import type { BaseTableFilterValues } from '@/shared/types/app/components/structures/table/layout/panels/filters/BaseTableFiltersPanelTypes'
import { formatApiDateTime } from '@/shared/utils/components/core/inputs/dateTimeFieldHelpers'
import { isSameCalendarSlot } from '@/shared/utils/components/structures/calendar/baseCalendarHelpers'
import {
  readBaseDataViewPopoverAccent,
  resolveBaseDataViewPopoverBox,
  resolveBaseDataViewPopoverStyle,
  type BaseDataViewPopoverAccent,
  type BaseDataViewPopoverBox,
} from '@/shared/utils/components/structures/dataview/baseDataViewToolPopoverHelpers'
import { buildTaskAppliedFilterChips } from '@/shared/utils/modules/tsk/task/buildTaskAppliedFilterChips'
import {
  formatTaskCalendarDaySummary,
  getTaskCalendarOccurrence,
  resolveTaskCalendarDateField,
} from '@/shared/utils/modules/tsk/task/taskCalendarHelpers'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 01/12/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Standalone task calendar with filters, drag-and-drop on all-day slots, and record actions.
 */

const TASK_COUNT_LABELS = {
  one: EnumAppDictionary.tsk.TASK_COUNT_ONE,
  many: EnumAppDictionary.tsk.TASK_COUNT_MANY,
  ofOne: EnumAppDictionary.tsk.TASK_COUNT_OF_ONE,
  ofMany: EnumAppDictionary.tsk.TASK_COUNT_OF_MANY,
}

export type TaskCalendarBoardProps = {
  readonly rows: readonly ResponseGetTaskRowType[]
  readonly total: number
  readonly loading: boolean
  readonly truncated: boolean
  readonly searchQuery: string
  readonly filterStructure: WebServiceFilterStructureDataType | null
  readonly structureLoading: boolean
  readonly draftFilters: BaseTableFilterValues
  readonly appliedFilters: BaseTableFilterValues
  readonly statusFilter: readonly TaskStatus[]
  readonly priorityFilter: readonly SprintPriority[]
  readonly sprintFilter: readonly string[]
  readonly sprints: readonly ResponseGetSprintRowType[]
  readonly sprintNames: ReadonlyMap<number, string>
  readonly onSearchChange: (value: string) => void
  readonly onDraftFiltersChange: (values: BaseTableFilterValues) => void
  readonly onApplyFilters: () => void
  readonly onStatusFilterChange: (statuses: readonly TaskStatus[]) => void
  readonly onPriorityFilterChange: (priorities: readonly SprintPriority[]) => void
  readonly onSprintFilterChange: (sprints: readonly string[]) => void
  readonly onClearAppliedFilter: (field: string) => void
  readonly onClearFilters: () => void
  readonly onTaskUpdated: (task: Omit<ResponseGetTaskRowType, 'tags'>) => void
  readonly onTaskFinished: (task: Omit<ResponseGetTaskRowType, 'tags'>) => void
  readonly onCreate: () => void
  readonly onOpen: (task: ResponseGetTaskRowType) => void
  readonly onEdit: (task: ResponseGetTaskRowType) => void
  readonly onDelete: (task: ResponseGetTaskRowType) => void
}

export function TaskCalendarBoard({
  rows,
  total,
  loading,
  truncated,
  searchQuery,
  filterStructure,
  structureLoading,
  draftFilters,
  appliedFilters,
  statusFilter,
  priorityFilter,
  sprintFilter,
  sprints,
  sprintNames,
  onSearchChange,
  onDraftFiltersChange,
  onApplyFilters,
  onStatusFilterChange,
  onPriorityFilterChange,
  onSprintFilterChange,
  onClearAppliedFilter,
  onClearFilters,
  onTaskUpdated,
  onTaskFinished,
  onCreate,
  onOpen,
  onEdit,
  onDelete,
}: TaskCalendarBoardProps) {
  const dictionary = useAppDictionary()
  const module = getModuleDefinition(EnumModuleSystem.TASKS)
  const openLabel = dictionary(EnumAppDictionary.tsk.SPRINT_DETAILS)
  const editLabel = dictionary(EnumAppDictionary.tsk.SPRINT_EDIT)
  const finishLabel = dictionary(EnumAppDictionary.tsk.TASK_FINISH)
  const deleteLabel = dictionary(EnumAppDictionary.tsk.SPRINT_DELETE)
  const emptyMessage = dictionary(EnumAppDictionary.tsk.TASK_CALENDAR_EMPTY)
  const emptyHint = dictionary(EnumAppDictionary.tsk.TASK_CALENDAR_EMPTY_HINT)
  const clearFiltersLabel = dictionary(EnumAppDictionary.tsk.SPRINT_FILTERS_CLEAR)
  const { finish } = useTaskFinish(onTaskFinished)
  const [moving, setMoving] = useState(false)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const filtersRootRef = useRef<HTMLDivElement>(null)
  const filtersPanelRef = useRef<HTMLDivElement>(null)
  const [filtersBox, setFiltersBox] = useState<BaseDataViewPopoverBox | null>(null)
  const [filtersAccent, setFiltersAccent] = useState<BaseDataViewPopoverAccent | null>(null)
  const filtersTitle = dictionary(EnumAppDictionary.structures.DATAVIEW_APPLY_FILTERS)

  const filterChips = buildTaskAppliedFilterChips(appliedFilters, dictionary, sprintNames)

  useLayoutEffect(() => {
    if (!filtersOpen) {
      return
    }

    function placePanel() {
      const trigger = filtersRootRef.current?.querySelector('button')
      const panel = filtersPanelRef.current
      if (trigger == null || panel == null) {
        return
      }

      setFiltersBox(
        resolveBaseDataViewPopoverBox(
          trigger.getBoundingClientRect(),
          panel.offsetWidth,
          window.innerWidth,
          window.innerHeight,
        ),
      )
      setFiltersAccent(readBaseDataViewPopoverAccent(trigger))
    }

    placePanel()
    const frame = window.requestAnimationFrame(placePanel)
    window.addEventListener('resize', placePanel)
    window.addEventListener('scroll', placePanel, true)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', placePanel)
      window.removeEventListener('scroll', placePanel, true)
    }
  }, [filtersOpen])

  useEffect(() => {
    if (!filtersOpen) {
      return
    }

    function handlePointerDown(event: PointerEvent) {
      const target = event.target
      if (!(target instanceof Node)) {
        return
      }
      if (
        filtersRootRef.current?.contains(target) ||
        filtersPanelRef.current?.contains(target) ||
        (target instanceof Element &&
          Boolean(target.closest('.base-datetime-field__panel, .base-tooltip__tip')))
      ) {
        return
      }
      setFiltersOpen(false)
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setFiltersOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [filtersOpen])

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

  async function handleMove(change: BaseCalendarOccurrenceChange<ResponseGetTaskRowType>) {
    const dateField = resolveTaskCalendarDateField(change.row)
    if (dateField == null || moving) {
      return
    }

    const currentRaw = change.row[dateField]
    if (
      currentRaw != null &&
      currentRaw !== '' &&
      isSameCalendarSlot({ at: new Date(currentRaw), allDay: false }, change.to)
    ) {
      return
    }

    setMoving(true)
    try {
      const at = change.to.at
      const updated = await tskDispatcher.updateTask({
        id: change.row.id,
        [dateField]: formatApiDateTime({
          year: at.getFullYear(),
          month: at.getMonth(),
          day: at.getDate(),
          hours: at.getHours(),
          minutes: at.getMinutes(),
        }),
      })
      onTaskUpdated(updated)
      toastManager.showToast(
        EnumToastRegistry.Success,
        dictionary(EnumAppDictionary.tsk.TASK_UPDATED_TOAST),
        updated.title,
      )
    } finally {
      setMoving(false)
    }
  }

  return (
    <section
      className="task-calendar-board"
      style={{ '--module-accent': module.accentColor } as CSSProperties}
    >
      <div className="task-calendar-board__toolbar">
        <div className="task-calendar-board__toolbar-leading">
          <BaseSearchField
            className="task-calendar-board__search"
            placeholder={dictionary(EnumAppDictionary.tsk.TASK_SEARCH)}
            ariaLabel={dictionary(EnumAppDictionary.tsk.TASK_SEARCH)}
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
          />
          <div className="task-calendar-board__quick-filters">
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
            <div className="base-data-view-popover task-calendar-board__filters" ref={filtersRootRef}>
              <BaseIconButton
                variant="secondary"
                size="sm"
                ariaLabel={filtersTitle}
                className={joinClassNames(
                  filtersOpen && 'task-calendar-board__filters-trigger--open',
                )}
                onClick={() => setFiltersOpen((open) => !open)}
              >
                <ListFilter size={16} strokeWidth={2} aria-hidden="true" />
              </BaseIconButton>
              {filtersOpen
                ? createPortal(
                    <div
                      ref={filtersPanelRef}
                      className="base-data-view-popover__panel"
                      role="dialog"
                      aria-label={filtersTitle}
                      style={resolveBaseDataViewPopoverStyle(filtersBox, filtersAccent)}
                    >
                      <BaseTableFiltersPanel
                        entityFilters={filterStructure?.entityFilters ?? []}
                        dateFilters={filterStructure?.dateFilters ?? []}
                        values={draftFilters}
                        onValuesChange={onDraftFiltersChange}
                        onApply={() => {
                          onApplyFilters()
                          setFiltersOpen(false)
                        }}
                        onClear={() => {
                          onClearFilters()
                          setFiltersOpen(false)
                        }}
                        loading={loading}
                        structureLoading={structureLoading}
                      />
                    </div>,
                    document.body,
                  )
                : null}
            </div>
          </div>
        </div>
      </div>
      <div className="task-calendar-board__grid" aria-busy={loading || moving}>
        {loading && rows.length === 0 ? (
          <div className="task-calendar-board__loading" role="status">
            <BaseSpinner size="md" />
          </div>
        ) : (
          <>
            <BaseCalendar
              aria-label={dictionary(EnumAppDictionary.tsk.PAGE_CALENDAR)}
              data={rows}
              getRowId={(row) => String(row.id)}
              getOccurrence={getTaskCalendarOccurrence}
              field="dueDate"
              toolbarLeading={
                filterChips.length > 0 ? (
                  <SprintAppliedFilters
                    count={rows.length}
                    total={truncated || rows.length !== total ? total : null}
                    showCount={false}
                    countLabels={TASK_COUNT_LABELS}
                    chips={filterChips}
                    onRemove={onClearAppliedFilter}
                    onClear={() => {
                      onClearFilters()
                      onSearchChange('')
                    }}
                  />
                ) : null
              }
              renderEvent={({ row }) => (
                <TaskCalendarEvent task={row} sprintName={sprintNames.get(row.sprint)} />
              )}
              getDaySummary={(_day, dayRows) => formatTaskCalendarDaySummary(dayRows, dictionary)}
              eventActions={({ row }) => [
                {
                  id: 'open',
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
                {
                  id: 'delete',
                  label: deleteLabel,
                  icon: <Trash2 size={16} strokeWidth={2} aria-hidden="true" />,
                  danger: true,
                  onSelect: () => onDelete(row),
                },
              ]}
              onActivate={({ row }) => onOpen(row)}
              onMove={handleMove}
              className="task-calendar-board__calendar"
            />
            {!loading && rows.length === 0 ? (
              <div className="task-calendar-board__empty-overlay">
                <BaseEmptyState
                  tone="neutral"
                  className="task-calendar-board__empty"
                  icon={<CalendarDays strokeWidth={1.75} aria-hidden="true" />}
                  title={emptyMessage}
                  description={emptyHint}
                  action={
                    filterChips.length > 0 ? (
                      <BaseButton
                        variant="secondary"
                        size="sm"
                        onClick={() => {
                          onClearFilters()
                          onSearchChange('')
                        }}
                      >
                        {clearFiltersLabel}
                      </BaseButton>
                    ) : (
                      <BaseButton variant="primary" size="sm" onClick={onCreate}>
                        <Plus size={16} strokeWidth={2.5} aria-hidden="true" />
                        {dictionary(EnumAppDictionary.tsk.QUICK_NEW_TASK)}
                      </BaseButton>
                    )
                  }
                />
              </div>
            ) : null}
            {loading || moving ? (
              <div className="task-calendar-board__refreshing" role="status" aria-live="polite">
                <BaseSpinner size="sm" />
              </div>
            ) : null}
          </>
        )}
      </div>
    </section>
  )
}