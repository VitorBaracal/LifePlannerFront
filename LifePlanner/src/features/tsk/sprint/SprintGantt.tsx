import { useState } from 'react'
import { Rows3 } from 'lucide-react'
import { BaseButton } from '@/components/core/buttons/BaseButton'
import { BaseChart } from '@/components/structures/charts/core/BaseChart'
import { SprintStatusBadge } from '@/features/tsk/sprint/SprintFieldBadge'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { EnumBaseChartType } from '@/shared/enums/app/components/structures/charts/EnumBaseChartType'
import { EnumSprintStatusRegistry } from '@/shared/enums/app/modules/tsk/EnumSprintStatus'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { useAppLanguage } from '@/shared/hooks/app/useAppLanguage'
import type { BaseChartGanttBar } from '@/shared/types/app/components/structures/charts/core/BaseChartTypes'
import type { ResponseGetSprintRowType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/types/ResponseGetSprintRowType'
import { formatSprintPeriod, formatSprintTick } from '@/shared/utils/modules/tsk/sprint/formatSprintDate'
import type { SprintProgress } from '@/shared/utils/modules/tsk/sprint/resolveSprintProgress'
import {
  resolveSprintGantt,
  resolveSprintGanttStatus,
} from '@/shared/utils/modules/tsk/sprint/resolveSprintGantt'

/**
 * Created at: 18/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Sprint timeline. The plot is the Gantt chart type. Today is the center.
 */

export type SprintGanttProps = {
  readonly rows: readonly ResponseGetSprintRowType[]
  readonly progressById: ReadonlyMap<number, SprintProgress>
  readonly loading?: boolean
}

const LEGEND = ['IN_PROGRESS', 'LAUNCHED', 'SUSPENDED', 'FINISHED'] as const

const BAR_COLOR: Record<string, string> = {
  IN_PROGRESS: 'var(--chart-1)',
  LAUNCHED: 'var(--chart-6)',
  SUSPENDED: 'var(--warning)',
  FINISHED: 'var(--success)',
}

export function SprintGantt({ rows, progressById, loading = false }: SprintGanttProps) {
  const dictionary = useAppDictionary()
  const language = useAppLanguage()
  const layout = resolveSprintGantt(rows, progressById)
  const [asTable, setAsTable] = useState(false)
  const rowsById = new Map(rows.map((row) => [row.id, row]))

  function renderTip(bar: BaseChartGanttBar) {
    const row = rowsById.get(Number(bar.id))
    const period = row == null ? '' : formatSprintPeriod(row.startDate, row.dueDate, language)
    const status = row == null ? bar.label : dictionary(EnumSprintStatusRegistry[resolveSprintGanttStatus(row.status)].label)

    return (
      <>
        <strong>{bar.label}</strong>
        {period ? <span>{period}</span> : null}
        <span>
          {status}
          {' · '}
          {bar.percent}%
        </span>
      </>
    )
  }

  return (
    <section className="sprint-gantt" aria-label={dictionary(EnumAppDictionary.tsk.SPRINT_VIEW_TIMELINE)}>
      <header className="sprint-gantt__header">
        <div>
          <h2 className="sprint-gantt__title">{dictionary(EnumAppDictionary.tsk.SPRINT_VIEW_TIMELINE)}</h2>
          <p className="sprint-gantt__subtitle">{dictionary(EnumAppDictionary.tsk.SPRINT_GANTT_SUBTITLE)}</p>
        </div>
        <BaseButton variant="ghost" size="sm" onClick={() => setAsTable((current) => !current)}>
          <Rows3 size={16} strokeWidth={2} aria-hidden="true" />
          {dictionary(
            asTable
              ? EnumAppDictionary.tsk.SPRINT_GANTT_AS_CHART
              : EnumAppDictionary.tsk.SPRINT_GANTT_AS_TABLE,
          )}
        </BaseButton>
      </header>
      {loading ? (
        <p className="sprint-gantt__empty">{dictionary(EnumAppDictionary.structures.CARDS_LOADING)}</p>
      ) : layout.bars.length === 0 ? (
        <p className="sprint-gantt__empty">{dictionary(EnumAppDictionary.tsk.SPRINT_GANTT_EMPTY)}</p>
      ) : asTable ? (
        <table className="sprint-gantt__table">
          <thead>
            <tr>
              <th scope="col">{dictionary(EnumAppDictionary.tsk.SPRINT_NAME)}</th>
              <th scope="col">{dictionary(EnumAppDictionary.tsk.SPRINT_SORT_PERIOD)}</th>
              <th scope="col">{dictionary(EnumAppDictionary.tsk.SPRINT_STATUS)}</th>
              <th scope="col">{dictionary(EnumAppDictionary.tsk.SPRINT_PROGRESS)}</th>
            </tr>
          </thead>
          <tbody>
            {layout.bars.map((bar) => {
              const row = rowsById.get(bar.id)

              return (
                <tr key={bar.id}>
                  <th scope="row">{bar.name}</th>
                  <td>{row == null ? '' : formatSprintPeriod(row.startDate, row.dueDate, language)}</td>
                  <td>{row == null ? null : <SprintStatusBadge status={row.status} />}</td>
                  <td>{bar.percent}%</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      ) : (
        <BaseChart
          chartType={EnumBaseChartType.GANTT}
          aria-label={dictionary(EnumAppDictionary.tsk.SPRINT_VIEW_TIMELINE)}
          bars={layout.bars.map((bar) => ({
            id: String(bar.id),
            label: bar.name,
            left: bar.left,
            width: bar.width,
            percent: bar.percent,
            color: BAR_COLOR[resolveSprintGanttStatus(bar.status)] ?? 'var(--chart-6)',
          }))}
          ticks={layout.ticks.map((tick) => ({
            id: String(tick.time),
            at: tick.at,
            label: formatSprintTick(tick.time, language),
          }))}
          today={
            layout.today == null
              ? null
              : { at: layout.today, label: dictionary(EnumAppDictionary.tsk.SPRINT_GANTT_TODAY) }
          }
          legend={LEGEND.map((status) => ({
            id: status,
            label: dictionary(EnumSprintStatusRegistry[status].label),
            color: BAR_COLOR[status] ?? 'var(--chart-6)',
          }))}
          renderTip={renderTip}
        />
      )}
    </section>
  )
}
