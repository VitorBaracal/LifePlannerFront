import { BaseCheckbox } from '@/components/core/checkbox/BaseCheckbox'
import { SprintProgressBar } from '@/features/tsk/sprint/SprintProgressBar'
import {
  SprintPriorityBadge,
  SprintStatusBadge,
} from '@/features/tsk/sprint/SprintFieldBadge'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import type { ResponseGetSprintRowType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/types/ResponseGetSprintRowType'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { SprintProgress } from '@/shared/utils/modules/tsk/sprint/resolveSprintProgress'

/**
 * Created at: 15/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Sprint card. The card opens the detail drawer. The grid menu owns the actions.
 */

export type SprintRecordProps = {
  readonly sprint: ResponseGetSprintRowType
  readonly periodLabel?: string
  readonly progress?: SprintProgress
  readonly selected?: boolean
  readonly onSelectedChange: (selected: boolean) => void
  readonly onOpen: () => void
}

export function SprintRecord({
  sprint,
  periodLabel,
  progress,
  selected = false,
  onSelectedChange,
  onOpen,
}: SprintRecordProps) {
  const dictionary = useAppDictionary()
  const overdue = progress?.overdue ?? 0

  return (
    <article
      className={joinClassNames('sprint-record', selected && 'sprint-record--selected')}
      aria-selected={selected}
      onClick={onOpen}
    >
      <div className="sprint-record__top">
        <span
          className="sprint-record__check"
          onClick={(event) => event.stopPropagation()}
          onKeyDown={(event) => event.stopPropagation()}
        >
          <BaseCheckbox
            bare
            checked={selected}
            aria-label={dictionary(EnumAppDictionary.tsk.SPRINT_SELECT, { name: sprint.name })}
            onCheckedChange={onSelectedChange}
          />
        </span>
        <SprintStatusBadge status={sprint.status} />
      </div>
      <h3 className="sprint-record__title">{sprint.name}</h3>
      {sprint.description ? (
        <p className="sprint-record__description">{sprint.description}</p>
      ) : null}
      {progress ? (
        <div className="sprint-record__progress">
          <SprintProgressBar progress={progress} />
        </div>
      ) : null}
      <div className="sprint-record__foot">
        {periodLabel ? <span className="sprint-record__date">{periodLabel}</span> : <span />}
        {overdue > 0 ? (
          <span className="sprint-record__overdue">
            {dictionary(EnumAppDictionary.tsk.SPRINT_OVERDUE_COUNT, { count: String(overdue) })}
          </span>
        ) : (
          <SprintPriorityBadge priority={sprint.priority} />
        )}
      </div>
    </article>
  )
}
