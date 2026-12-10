import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { BaseButton } from '@/components/core/buttons/BaseButton'
import { CreateTaskForm } from '@/features/tsk/task/CreateTaskForm'
import { DeleteTaskDialog } from '@/features/tsk/task/DeleteTaskDialog'
import { TaskCalendarBoard } from '@/features/tsk/calendar/TaskCalendarBoard'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { useLocalizedPath } from '@/shared/hooks/app/useLocalizedPath'
import { useTaskCalendarData } from '@/shared/hooks/modules/tsk/task/useTaskCalendarData'
import { useTaskSprints } from '@/shared/hooks/modules/tsk/task/useTaskSprints'
import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'
import { buildTaskScreenPath } from '@/shared/utils/modules/tsk/task/taskScreenPath'

/**
 * Created at: 01/12/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Tasks calendar page. Month, week, and day grid with filters and task record actions.
 */

export function TasksCalendarPage() {
  const dictionary = useAppDictionary()
  const localize = useLocalizedPath()
  const navigate = useNavigate()
  const calendar = useTaskCalendarData()
  const { sprints, sprintNames } = useTaskSprints()
  const [createOpen, setCreateOpen] = useState(false)
  const [editing, setEditing] = useState<ResponseGetTaskRowType | null>(null)
  const [deleting, setDeleting] = useState<ResponseGetTaskRowType | null>(null)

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

  function applyUpdate(task: Omit<ResponseGetTaskRowType, 'tags'>) {
    calendar.replaceRow(task)
  }

  return (
    <main className="module-page module-page--dashboard tasks-calendar-page">
      <header className="tasks-calendar-page__header">
        <div className="tasks-calendar-page__heading">
          <div className="tasks-calendar-page__title-row">
            <h1 className="module-page__title">{dictionary(EnumAppDictionary.tsk.PAGE_CALENDAR)}</h1>
            <BaseButton variant="primary" onClick={openCreate}>
              <Plus size={16} strokeWidth={2.5} aria-hidden="true" />
              {dictionary(EnumAppDictionary.tsk.QUICK_NEW_TASK)}
            </BaseButton>
          </div>
          <p className="module-page__subtitle">
            {dictionary(EnumAppDictionary.tsk.TASK_CALENDAR_DESCRIPTION)}
          </p>
        </div>
      </header>
      <TaskCalendarBoard
        rows={calendar.rows}
        total={calendar.total}
        loading={calendar.loading}
        truncated={calendar.truncated}
        searchQuery={calendar.searchQuery}
        filterStructure={calendar.filterStructure}
        structureLoading={calendar.structureLoading}
        draftFilters={calendar.draftFilters}
        appliedFilters={calendar.appliedFilters}
        statusFilter={calendar.statusFilter}
        priorityFilter={calendar.priorityFilter}
        sprintFilter={calendar.sprintFilter}
        sprints={sprints}
        sprintNames={sprintNames}
        onSearchChange={calendar.onSearchChange}
        onDraftFiltersChange={calendar.onDraftFiltersChange}
        onApplyFilters={calendar.onApplyFilters}
        onStatusFilterChange={calendar.onStatusFilterChange}
        onPriorityFilterChange={calendar.onPriorityFilterChange}
        onSprintFilterChange={calendar.onSprintFilterChange}
        onClearAppliedFilter={calendar.onClearAppliedFilter}
        onClearFilters={calendar.onClearFilters}
        onTaskUpdated={applyUpdate}
        onTaskFinished={applyUpdate}
        onCreate={openCreate}
        onOpen={openDetail}
        onEdit={openEdit}
        onDelete={setDeleting}
      />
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
          calendar.reload()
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
          calendar.removeRow(id)
          setDeleting(null)
          if (editing?.id === id) {
            setEditing(null)
          }
        }}
      />
    </main>
  )
}