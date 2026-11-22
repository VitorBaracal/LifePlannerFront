import { useMemo, useState } from 'react'
import { AlertCircle, CheckCircle2, Sun, Target } from 'lucide-react'
import { BaseStatCard } from '@/components/core/cards/BaseStatCard'
import { ToggleGroup } from '@/components/core/controls/ToggleGroup'
import { DashboardPanel } from '@/components/shared/panel/DashboardPanel'
import { BaseChart } from '@/components/structures/charts/core/BaseChart'
import { TaskDayList } from '@/features/tsk/task/TaskDayList'
import { EnumBaseChartType } from '@/shared/enums/app/components/structures/charts/EnumBaseChartType'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import {
  EnumSprintPriority,
  EnumSprintPriorityRegistry,
} from '@/shared/enums/app/modules/tsk/EnumSprintPriority'
import {
  EnumTaskDashboardRange,
  EnumTaskDashboardRangeRegistry,
  getTaskDashboardRangeList,
  type TaskDashboardRange,
} from '@/shared/enums/app/modules/tsk/EnumTaskDashboardRange'
import { EnumTaskStatusRegistry } from '@/shared/enums/app/modules/tsk/EnumTaskStatus'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { useAppLanguage } from '@/shared/hooks/app/useAppLanguage'
import { useTaskFinish } from '@/shared/hooks/modules/tsk/task/useTaskFinish'
import type { ResponseFinishTaskType } from '@/shared/types/api/modules/tsk/task/webServiceFinishTask/structures/ResponseFinishTaskType'
import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'
import { buildTaskDashboard } from '@/shared/utils/modules/tsk/task/buildTaskDashboard'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Task dashboard. KPIs, today's and overdue lists, the completion trend, and the priority, status, and sprint mixes.
 */

const ICON_PROPS = { size: 18, strokeWidth: 2, 'aria-hidden': true as const }

const PRIORITY_COLORS = {
  [EnumSprintPriority.CRITICAL]: 'var(--badge-priority-critical-text)',
  [EnumSprintPriority.HIGH]: 'var(--badge-priority-high-text)',
  [EnumSprintPriority.MEDIUM]: 'var(--badge-priority-medium-text)',
  [EnumSprintPriority.LOW]: 'var(--badge-priority-low-text)',
}

const DAY_LIST_LIMIT = 6

export type TaskDashboardProps = {
  readonly tasks: readonly ResponseGetTaskRowType[]
  readonly loading: boolean
  readonly truncated: boolean
  readonly now: Date
  readonly sprintNames: ReadonlyMap<number, string>
  readonly onTaskFinished: (task: ResponseFinishTaskType) => void
  readonly onOpen: (task: ResponseGetTaskRowType) => void
}

export function TaskDashboard({
  tasks,
  loading,
  truncated,
  now,
  sprintNames,
  onTaskFinished,
  onOpen,
}: TaskDashboardProps) {
  const dictionary = useAppDictionary()
  const language = useAppLanguage()
  const [range, setRange] = useState<TaskDashboardRange>(EnumTaskDashboardRange.WEEK)
  const [finishingIds, setFinishingIds] = useState<ReadonlySet<number>>(() => new Set())
  const { finish } = useTaskFinish(onTaskFinished)
  const rangeDefinition = EnumTaskDashboardRangeRegistry[range]
  const dashboard = useMemo(
    () => buildTaskDashboard(tasks, rangeDefinition, now),
    [now, rangeDefinition, tasks],
  )
  const rangeName = dictionary(rangeDefinition.label).toLowerCase()
  const value = (count: number) => (loading ? '—' : String(count))

  async function finishOne(task: ResponseGetTaskRowType) {
    setFinishingIds((current) => new Set(current).add(task.id))
    await finish([task])
    setFinishingIds((current) => {
      const next = new Set(current)
      next.delete(task.id)
      return next
    })
  }

  const trendData = dashboard.buckets.map((bucket) => ({
    label: bucket.start.toLocaleDateString(language, { day: '2-digit', month: 'short' }),
    completed: bucket.completed,
    created: bucket.created,
  }))
  const statusData = [...dashboard.byStatus.entries()].map(([status, count]) => ({
    label: dictionary(EnumTaskStatusRegistry[status].label),
    count,
  }))
  const sprintData = dashboard.sprintLoad.map((load) => ({
    label: sprintNames.get(load.sprint) ?? `#${load.sprint}`,
    open: load.open,
    finished: load.finished,
  }))
  const prioritySlices = [...dashboard.openByPriority.entries()].map(([priority, count]) => ({
    id: priority,
    label: dictionary(EnumSprintPriorityRegistry[priority].label),
    value: count,
    color: PRIORITY_COLORS[priority],
  }))
  const delta = dashboard.completedInRange - dashboard.completedPreviousRange

  return (
    <div className="task-dashboard">
      <div className="task-dashboard__toolbar">
        <ToggleGroup
          aria-label={dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_RANGE)}
          options={getTaskDashboardRangeList().map((item) => ({
            id: item.id,
            label: dictionary(item.label),
          }))}
          value={range}
          onChange={setRange}
        />
        {truncated ? (
          <p className="task-dashboard__note">{dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_TRUNCATED)}</p>
        ) : null}
      </div>
      <section className="task-dashboard__kpis" aria-label={dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_KPIS)}>
        <BaseStatCard
          title={dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_TODAY)}
          value={value(dashboard.dueToday)}
          icon={<Sun {...ICON_PROPS} />}
          caption={dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_TODAY_URGENT, {
            count: String(dashboard.dueTodayUrgent),
          })}
        />
        <BaseStatCard
          title={dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_OVERDUE)}
          value={value(dashboard.overdue)}
          icon={<AlertCircle {...ICON_PROPS} />}
          caption={
            dashboard.overdue > 0
              ? dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_OLDEST, {
                  count: String(dashboard.oldestOverdueDays),
                })
              : dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_NONE_OVERDUE)
          }
        />
        <BaseStatCard
          title={dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_COMPLETED)}
          value={value(dashboard.completedInRange)}
          icon={<CheckCircle2 {...ICON_PROPS} />}
          delta={
            loading
              ? undefined
              : {
                  direction: delta > 0 ? 'up' : delta < 0 ? 'down' : 'flat',
                  value: `${delta > 0 ? '+' : ''}${delta}`,
                }
          }
          caption={dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_VS_PREVIOUS)}
        />
        <BaseStatCard
          title={dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_RATE)}
          value={loading ? '—' : `${dashboard.completionRate}%`}
          icon={<Target {...ICON_PROPS} />}
          caption={dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_RATE_CAPTION, { range: rangeName })}
        />
      </section>
      <div className="task-dashboard__grid">
        <DashboardPanel
          className="task-dashboard__today"
          title={dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_TODAY_TITLE)}
          subtitle={now.toLocaleDateString(language, { weekday: 'long', day: 'numeric', month: 'long' })}
        >
          {loading ? (
            <p className="task-dashboard__loading">{dictionary(EnumAppDictionary.structures.CHART_LOADING)}</p>
          ) : (
            <TaskDayList
              aria-label={dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_TODAY_TITLE)}
              tasks={dashboard.todayTasks}
              now={now}
              sprintNames={sprintNames}
              finishingIds={finishingIds}
              limit={DAY_LIST_LIMIT}
              empty={dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_TODAY_EMPTY)}
              onFinish={(task) => {
                void finishOne(task)
              }}
              onOpen={onOpen}
            />
          )}
        </DashboardPanel>
        <DashboardPanel
          className="task-dashboard__trend"
          title={dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_TREND)}
          subtitle={dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_TREND_SUBTITLE, {
            completed: String(dashboard.completedInRange),
            created: String(dashboard.createdInRange),
            range: rangeName,
          })}
        >
          <BaseChart
            chartType={EnumBaseChartType.AREA}
            data={trendData}
            xKey="label"
            series={[
              {
                key: 'completed',
                label: dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_SERIES_COMPLETED),
                color: 'var(--chart-1)',
              },
              {
                key: 'created',
                label: dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_SERIES_CREATED),
                color: 'var(--chart-6)',
              },
            ]}
            height={260}
            loading={loading}
            aria-label={dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_TREND)}
          />
        </DashboardPanel>
        <DashboardPanel
          className="task-dashboard__third"
          title={dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_PRIORITY)}
          subtitle={dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_PRIORITY_SUBTITLE)}
        >
          <BaseChart
            chartType={EnumBaseChartType.DONUT}
            slices={prioritySlices}
            centerLabel={dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_OPEN)}
            height={168}
            loading={loading}
            aria-label={dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_PRIORITY)}
          />
        </DashboardPanel>
        <DashboardPanel
          className="task-dashboard__third"
          title={dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_STATUS)}
          subtitle={dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_STATUS_SUBTITLE, {
            count: String(tasks.length),
          })}
        >
          <BaseChart
            chartType={EnumBaseChartType.BAR_HORIZONTAL}
            data={statusData}
            xKey="label"
            series={[
              {
                key: 'count',
                label: dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_SERIES_TASKS),
                color: 'var(--chart-1)',
              },
            ]}
            height={200}
            showLegend={false}
            loading={loading}
            aria-label={dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_STATUS)}
          />
        </DashboardPanel>
        <DashboardPanel
          className="task-dashboard__third"
          title={dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_OVERDUE_TITLE)}
          subtitle={dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_OVERDUE_SUBTITLE)}
        >
          {loading ? (
            <p className="task-dashboard__loading">{dictionary(EnumAppDictionary.structures.CHART_LOADING)}</p>
          ) : (
            <TaskDayList
              aria-label={dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_OVERDUE_TITLE)}
              tasks={dashboard.overdueTasks}
              now={now}
              sprintNames={sprintNames}
              finishingIds={finishingIds}
              limit={4}
              empty={dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_NONE_OVERDUE)}
              onFinish={(task) => {
                void finishOne(task)
              }}
              onOpen={onOpen}
            />
          )}
        </DashboardPanel>
        <DashboardPanel
          className="task-dashboard__wide"
          title={dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_SPRINTS)}
          subtitle={dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_SPRINTS_SUBTITLE)}
        >
          <BaseChart
            chartType={EnumBaseChartType.BAR_HORIZONTAL}
            data={sprintData}
            xKey="label"
            series={[
              {
                key: 'open',
                label: dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_SERIES_OPEN),
                color: 'var(--chart-1)',
              },
              {
                key: 'finished',
                label: dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_SERIES_FINISHED),
                color: 'var(--success)',
              },
            ]}
            height={Math.max(160, sprintData.length * 44 + 48)}
            loading={loading}
            emptyMessage={dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_SPRINTS_EMPTY)}
            aria-label={dictionary(EnumAppDictionary.tsk.TASK_DASHBOARD_SPRINTS)}
          />
        </DashboardPanel>
      </div>
    </div>
  )
}
