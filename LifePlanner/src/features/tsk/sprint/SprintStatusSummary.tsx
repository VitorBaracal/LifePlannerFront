import { CheckCircle2, Circle, PauseCircle, PlayCircle, Zap } from 'lucide-react'
import { BaseStatCard } from '@/components/core/cards/BaseStatCard'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import type { SprintStatusCounts } from '@/shared/hooks/modules/tsk/sprint/useSprintStatusCounts'

/**
 * Created at: 18/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: KPI cards for the sprint timeline: total and one card per status.
 */

export type SprintStatusSummaryProps = {
  readonly counts: SprintStatusCounts | null
}

const ICON_PROPS = { size: 18, strokeWidth: 2, 'aria-hidden': true as const }

export function SprintStatusSummary({ counts }: SprintStatusSummaryProps) {
  const dictionary = useAppDictionary()
  const value = (count: number | undefined) => (count == null ? '—' : String(count))

  const cards = [
    {
      id: 'total',
      title: dictionary(EnumAppDictionary.tsk.PAGE_SPRINTS),
      value: value(counts?.total),
      icon: <Zap {...ICON_PROPS} />,
    },
    {
      id: 'launched',
      title: dictionary(EnumAppDictionary.tsk.STATUS_LAUNCHED),
      value: value(counts?.launched),
      icon: <Circle {...ICON_PROPS} />,
    },
    {
      id: 'inProgress',
      title: dictionary(EnumAppDictionary.tsk.STATUS_IN_PROGRESS),
      value: value(counts?.inProgress),
      icon: <PlayCircle {...ICON_PROPS} />,
    },
    {
      id: 'suspended',
      title: dictionary(EnumAppDictionary.tsk.STATUS_SUSPENDED),
      value: value(counts?.suspended),
      icon: <PauseCircle {...ICON_PROPS} />,
    },
    {
      id: 'finished',
      title: dictionary(EnumAppDictionary.tsk.STATUS_FINISHED),
      value: value(counts?.finished),
      icon: <CheckCircle2 {...ICON_PROPS} />,
    },
  ]

  return (
    <div className="sprint-status-summary">
      {cards.map((card) => (
        <BaseStatCard key={card.id} title={card.title} value={card.value} icon={card.icon} />
      ))}
    </div>
  )
}
