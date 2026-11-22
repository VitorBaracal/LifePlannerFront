import { useMemo, useState } from 'react'
import { LayoutDashboard, LayoutGrid } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { BaseTabs } from '@/components/core/tabs/BaseTabs'
import { CreateTaskForm } from '@/features/tsk/task/CreateTaskForm'
import { DeleteTaskDialog } from '@/features/tsk/task/DeleteTaskDialog'
import { TaskBoard } from '@/features/tsk/task/TaskBoard'
import { TaskDashboard } from '@/features/tsk/task/TaskDashboard'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { useLocalizedPath } from '@/shared/hooks/app/useLocalizedPath'
import { useTaskDashboardData } from '@/shared/hooks/modules/tsk/task/useTaskDashboardData'
import { useTaskList } from '@/shared/hooks/modules/tsk/task/useTaskList'
import { useTaskSprints } from '@/shared/hooks/modules/tsk/task/useTaskSprints'
import type { BaseDataViewPresentation } from '@/shared/types/app/components/structures/dataview/BaseDataViewTypes'
import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'
import { sortTaskRows } from '@/shared/utils/modules/tsk/task/sortTaskRows'
import { buildTaskScreenPath } from '@/shared/utils/modules/tsk/task/taskScreenPath'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Tasks page. Overview collection, dashboard, create, edit, finish, and delete. Opening a task goes to its detail page.
 */

type TaskPageView = 'overview' | 'dashboard'

type TaskRowUpdate = Omit<ResponseGetTaskRowType, 'tags'>

export function TasksTasksPage() {
  const dictionary = useAppDictionary()
  const localize = useLocalizedPath()
  const navigate = useNavigate()
  const [now] = useState(() => new Date())
  const list = useTaskList()
  const { sprints, sprintNames } = useTaskSprints()
  const [view, setView] = useState<TaskPageView>('overview')
  const [dashboardRevision, setDashboardRevision] = useState(0)
  const dashboard = useTaskDashboardData(view === 'dashboard', dashboardRevision)
  const orderedRows = useMemo(
    () => sortTaskRows(list.rows, list.sort, sprintNames),
    [list.rows, list.sort, sprintNames],
  )
  const [presentation, setPresentation] = useState<BaseDataViewPresentation>('cards')
  const [createOpen, setCreateOpen] = useState(false)
  const [editing, setEditing] = useState<ResponseGetTaskRowType | null>(null)
  const [deleting, setDeleting] = useState<ResponseGetTaskRowType | null>(null)

  function refreshDashboard() {
    setDashboardRevision((current) => current + 1)
  }

  function applyUpdate(task: TaskRowUpdate) {
    list.replaceRow(task)
    dashboard.replaceTask(task)
  }

  function openCreate() {
    setEditing(null)
    setCreateOpen(true)
  }

  function openDetail(task: ResponseGetTaskRowType) {
    navigate(localize(buildTaskScreenPath(task.id)))
  }

  function openEdit(task: ResponseGetTaskRowType) {
    setCreateOpen(false)
    setEditing(task)
  }

  return (
    <main className="module-page module-page--dashboard tasks-tasks-page">
      <header className="tasks-tasks-page__header">
        <div>
          <h1 className="module-page__title">{dictionary(EnumAppDictionary.tsk.PAGE_TASKS)}</h1>
          <p className="module-page__subtitle">
            {dictionary(EnumAppDictionary.tsk.TASK_PAGE_DESCRIPTION)}
          </p>
        </div>
      </header>
      <BaseTabs
        aria-label={dictionary(EnumAppDictionary.tsk.PAGE_TASKS)}
        value={view}
        tabs={[
          {
            id: 'overview',
            label: dictionary(EnumAppDictionary.tsk.TASK_VIEW_OVERVIEW),
            icon: <LayoutGrid size={16} strokeWidth={2} aria-hidden="true" />,
          },
          {
            id: 'dashboard',
            label: dictionary(EnumAppDictionary.tsk.TASK_VIEW_DASHBOARD),
            icon: <LayoutDashboard size={16} strokeWidth={2} aria-hidden="true" />,
          },
        ]}
        onChange={setView}
      />
      {view === 'overview' ? (
        <TaskBoard
          presentation={presentation}
          rows={orderedRows}
          columns={list.allColumns}
          loading={list.loading}
          searchQuery={list.searchQuery}
          sort={list.sort}
          pagination={list.pagination}
          pageSize={list.pageSize}
          now={now}
          sprints={sprints}
          sprintNames={sprintNames}
          filterStructure={list.filterStructure}
          structureLoading={list.structureLoading}
          draftFilters={list.draftFilters}
          appliedFilters={list.appliedFilters}
          collectionTotal={list.collectionTotal}
          statusFilter={list.statusFilter}
          priorityFilter={list.priorityFilter}
          sprintFilter={list.sprintFilter}
          selectedRowIds={list.selectedRowIds}
          onPresentationChange={setPresentation}
          onSearchChange={list.onSearchChange}
          onSortChange={list.onSortChange}
          onPageChange={list.onPageChange}
          onPageSizeChange={list.onPageSizeChange}
          onDraftFiltersChange={list.onDraftFiltersChange}
          onApplyFilters={list.onApplyFilters}
          onClearFilters={list.onClearFilters}
          onStatusFilterChange={list.onStatusFilterChange}
          onPriorityFilterChange={list.onPriorityFilterChange}
          onSprintFilterChange={list.onSprintFilterChange}
          onClearAppliedFilter={list.onClearAppliedFilter}
          onSelectedRowIdsChange={list.onSelectedRowIdsChange}
          onTaskFinished={applyUpdate}
          onCreate={openCreate}
          onOpen={openDetail}
          onEdit={openEdit}
          onDelete={setDeleting}
        />
      ) : (
        <TaskDashboard
          tasks={dashboard.tasks}
          loading={dashboard.loading}
          truncated={dashboard.truncated}
          now={now}
          sprintNames={sprintNames}
          onTaskFinished={applyUpdate}
          onOpen={openDetail}
        />
      )}
      <CreateTaskForm
        open={createOpen || editing != null}
        task={editing}
        sprints={sprints}
        onClose={() => {
          setCreateOpen(false)
          setEditing(null)
        }}
        onCreated={() => {
          setCreateOpen(false)
          list.reload()
          refreshDashboard()
        }}
        onUpdated={(task) => {
          applyUpdate(task)
          setEditing(null)
        }}
      />
      <DeleteTaskDialog
        task={deleting}
        onClose={() => setDeleting(null)}
        onDeleted={(id) => {
          list.removeRow(id)
          refreshDashboard()
          setDeleting(null)
          if (editing?.id === id) {
            setEditing(null)
          }
        }}
      />
    </main>
  )
}
