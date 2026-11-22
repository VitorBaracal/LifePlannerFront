import { useMemo, useState } from 'react'
import { LayoutGrid, GanttChart } from 'lucide-react'
import { BaseTabs } from '@/components/core/tabs/BaseTabs'
import { CreateSprintForm } from '@/features/tsk/sprint/CreateSprintForm'
import { DeleteSprintDialog } from '@/features/tsk/sprint/DeleteSprintDialog'
import { SprintBoard } from '@/features/tsk/sprint/SprintBoard'
import { SprintDetailDrawer } from '@/features/tsk/sprint/SprintDetailDrawer'
import { SprintGantt } from '@/features/tsk/sprint/SprintGantt'
import { SprintStatusSummary } from '@/features/tsk/sprint/SprintStatusSummary'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { useSprintDeepLink } from '@/shared/hooks/modules/tsk/sprint/useSprintDeepLink'
import { useSprintList } from '@/shared/hooks/modules/tsk/sprint/useSprintList'
import { useSprintProgress } from '@/shared/hooks/modules/tsk/sprint/useSprintProgress'
import { useSprintStatusCounts } from '@/shared/hooks/modules/tsk/sprint/useSprintStatusCounts'
import { useSprintTimeline } from '@/shared/hooks/modules/tsk/sprint/useSprintTimeline'
import type { BaseDataViewPresentation } from '@/shared/types/app/components/structures/dataview/BaseDataViewTypes'
import type { ResponseGetSprintRowType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/types/ResponseGetSprintRowType'
import { sortSprintRows } from '@/shared/utils/modules/tsk/sprint/sortSprintRows'

/**
 * Created at: 15/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Tasks sprints page. Overview collection, timeline, create, edit, delete, and the detail sheet.
 */

type SprintPageView = 'overview' | 'timeline'

export function TasksSprintsPage() {
  const dictionary = useAppDictionary()
  const list = useSprintList()
  const [view, setView] = useState<SprintPageView>('overview')
  const [timelineRevision, setTimelineRevision] = useState(0)
  const timeline = useSprintTimeline(view === 'timeline', timelineRevision)
  const counts = useSprintStatusCounts(view === 'timeline', timelineRevision)
  const overviewIds = list.rows.map((row) => row.id)
  const timelineIds = timeline.rows.map((row) => row.id)
  const progressById = useSprintProgress(view === 'timeline' ? timelineIds : overviewIds)
  const orderedRows = useMemo(
    () => sortSprintRows(list.rows, list.sort, progressById),
    [list.rows, list.sort, progressById],
  )
  const [presentation, setPresentation] = useState<BaseDataViewPresentation>('cards')
  const [createOpen, setCreateOpen] = useState(false)
  const [selected, setSelected] = useState<ResponseGetSprintRowType | null>(null)
  const [editing, setEditing] = useState<ResponseGetSprintRowType | null>(null)
  const [deleting, setDeleting] = useState<ResponseGetSprintRowType | null>(null)

  useSprintDeepLink((sprint) => {
    setView('overview')
    setEditing(null)
    setSelected(sprint)
  })

  function refreshTimeline() {
    setTimelineRevision((current) => current + 1)
  }

  function openCreate() {
    setEditing(null)
    setCreateOpen(true)
  }

  function closeCreate() {
    setCreateOpen(false)
  }

  return (
    <main className="module-page module-page--dashboard tasks-sprints-page">
      <header className="tasks-sprints-page__header">
        <div>
          <h1 className="module-page__title">{dictionary(EnumAppDictionary.tsk.PAGE_SPRINTS)}</h1>
          <p className="module-page__subtitle">
            {dictionary(EnumAppDictionary.tsk.SPRINT_PAGE_DESCRIPTION)}
          </p>
        </div>
      </header>
      <BaseTabs
        aria-label={dictionary(EnumAppDictionary.tsk.PAGE_SPRINTS)}
        value={view}
        tabs={[
          {
            id: 'overview',
            label: dictionary(EnumAppDictionary.tsk.SPRINT_VIEW_OVERVIEW),
            icon: <LayoutGrid size={16} strokeWidth={2} aria-hidden="true" />,
          },
          {
            id: 'timeline',
            label: dictionary(EnumAppDictionary.tsk.SPRINT_VIEW_TIMELINE),
            icon: <GanttChart size={16} strokeWidth={2} aria-hidden="true" />,
          },
        ]}
        onChange={setView}
      />
      {view === 'overview' ? (
        <SprintBoard
          presentation={presentation}
          rows={orderedRows}
          columns={list.allColumns}
          loading={list.loading}
          searchQuery={list.searchQuery}
          sort={list.sort}
          pagination={list.pagination}
          pageSize={list.pageSize}
          onPresentationChange={setPresentation}
          onSearchChange={list.onSearchChange}
          onSortChange={list.onSortChange}
          onPageChange={list.onPageChange}
          onPageSizeChange={list.onPageSizeChange}
          progressById={progressById}
          filterStructure={list.filterStructure}
          structureLoading={list.structureLoading}
          draftFilters={list.draftFilters}
          onDraftFiltersChange={list.onDraftFiltersChange}
          onApplyFilters={list.onApplyFilters}
          onClearFilters={list.onClearFilters}
          appliedFilters={list.appliedFilters}
          collectionTotal={list.collectionTotal}
          statusFilter={list.statusFilter}
          priorityFilter={list.priorityFilter}
          onStatusFilterChange={list.onStatusFilterChange}
          onPriorityFilterChange={list.onPriorityFilterChange}
          onClearAppliedFilter={list.onClearAppliedFilter}
          selectedRowIds={list.selectedRowIds}
          onSelectedRowIdsChange={list.onSelectedRowIdsChange}
          onSprintReplaced={(sprint) => {
            list.replaceRow(sprint)
            refreshTimeline()
            if (selected?.id === sprint.id) {
              setSelected(sprint)
            }
          }}
          onCreate={openCreate}
          onOpen={(sprint) => {
            setEditing(null)
            setSelected(sprint)
          }}
          onEdit={(sprint) => {
            closeCreate()
            setSelected(null)
            setEditing(sprint)
          }}
          onDelete={setDeleting}
        />
      ) : (
        <div className="tasks-sprints-page__timeline">
          <SprintStatusSummary counts={counts} />
          <SprintGantt rows={timeline.rows} progressById={progressById} loading={timeline.loading} />
        </div>
      )}
      <CreateSprintForm
        open={createOpen || editing != null}
        sprint={editing}
        onClose={() => {
          closeCreate()
          setEditing(null)
        }}
        onCreated={() => {
          closeCreate()
          list.reload()
          refreshTimeline()
        }}
        onUpdated={(sprint) => {
          list.replaceRow(sprint)
          setEditing(null)
          refreshTimeline()
          if (selected?.id === sprint.id) {
            setSelected(sprint)
          }
        }}
      />
      <SprintDetailDrawer
        sprint={selected}
        progress={selected == null ? undefined : progressById.get(selected.id)}
        onClose={() => setSelected(null)}
      />
      <DeleteSprintDialog
        sprint={deleting}
        onClose={() => setDeleting(null)}
        onDeleted={(id) => {
          list.removeRow(id)
          refreshTimeline()
          setDeleting(null)
          if (selected?.id === id) {
            setSelected(null)
          }
          if (editing?.id === id) {
            setEditing(null)
          }
        }}
      />
    </main>
  )
}
