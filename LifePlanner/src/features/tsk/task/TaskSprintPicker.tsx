import { useId, useState } from 'react'
import { BaseSearchField } from '@/components/core/inputs/BaseSearchField'
import { BaseRadio } from '@/components/core/radio/BaseRadio'
import { BaseRadioGroup } from '@/components/core/radio/BaseRadioGroup'
import { SprintStatusIcon } from '@/features/tsk/sprint/SprintStatusIcon'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { EnumSprintStatusRegistry, isSprintStatus } from '@/shared/enums/app/modules/tsk/EnumSprintStatus'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { useAppLanguage } from '@/shared/hooks/app/useAppLanguage'
import type { ResponseGetSprintRowType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/types/ResponseGetSprintRowType'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import { formatSprintPeriod } from '@/shared/utils/modules/tsk/sprint/formatSprintDate'
import { resolveTaskSprintChoices } from '@/shared/utils/modules/tsk/task/resolveTaskSprintChoices'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Sprint choice for a task. Lists open sprints with status and period, searchable when the list grows. Locked on edit.
 */

const SEARCH_THRESHOLD = 5

export type TaskSprintPickerProps = {
  readonly name?: string
  readonly locked?: boolean
  readonly required?: boolean
  readonly value: string
  readonly sprints: readonly ResponseGetSprintRowType[]
  readonly label: string
  readonly hint?: string
  readonly onChange: (value: string) => void
  readonly className?: string
}

export function TaskSprintPicker({
  name = 'sprint',
  locked = false,
  required = false,
  value,
  sprints,
  label,
  hint,
  onChange,
  className,
}: TaskSprintPickerProps) {
  const dictionary = useAppDictionary()
  const language = useAppLanguage()
  const labelId = useId()
  const [query, setQuery] = useState('')
  const available = resolveTaskSprintChoices(sprints, '', locked)
  const choices = resolveTaskSprintChoices(sprints, query, locked)
  const selected = sprints.find((sprint) => String(sprint.id) === value) ?? null

  function renderMeta(sprint: ResponseGetSprintRowType) {
    const period = formatSprintPeriod(sprint.startDate, sprint.dueDate, language)

    return (
      <span className="task-sprint-picker__meta">
        {isSprintStatus(sprint.status) ? (
          <>
            <SprintStatusIcon status={sprint.status} />
            {dictionary(EnumSprintStatusRegistry[sprint.status].label)}
          </>
        ) : null}
        <span aria-hidden="true">·</span>
        {period || dictionary(EnumAppDictionary.tsk.TASK_SPRINT_NO_DATES)}
      </span>
    )
  }

  let body
  if (locked) {
    body = selected ? (
      <div className="task-sprint-picker__locked">
        <span className="task-sprint-picker__name">{selected.name}</span>
        {renderMeta(selected)}
      </div>
    ) : null
  } else if (available.length === 0) {
    body = <p className="task-sprint-picker__empty">{dictionary(EnumAppDictionary.tsk.TASK_SPRINT_EMPTY)}</p>
  } else {
    body = (
      <>
        {available.length > SEARCH_THRESHOLD ? (
          <BaseSearchField
            size="sm"
            ariaLabel={dictionary(EnumAppDictionary.tsk.SPRINT_SEARCH)}
            placeholder={dictionary(EnumAppDictionary.tsk.SPRINT_SEARCH)}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onClear={() => setQuery('')}
          />
        ) : null}
        {choices.length > 0 ? (
          <BaseRadioGroup
            className="task-sprint-picker__list"
            name={name}
            aria-label={label}
            value={value}
            onChange={onChange}
          >
            {choices.map((sprint) => (
              <BaseRadio
                key={sprint.id}
                row
                className="task-sprint-picker__option"
                value={String(sprint.id)}
                label={<span className="task-sprint-picker__name">{sprint.name}</span>}
                description={renderMeta(sprint)}
              />
            ))}
          </BaseRadioGroup>
        ) : (
          <p className="task-sprint-picker__empty">{dictionary(EnumAppDictionary.tsk.TASK_SPRINT_NO_MATCH)}</p>
        )}
      </>
    )
  }

  return (
    <div
      className={joinClassNames('task-sprint-picker', locked && 'task-sprint-picker--locked', className)}
      role="group"
      aria-labelledby={labelId}
    >
      <span id={labelId} className="task-sprint-picker__label">
        {label}
        {required ? (
          <span className="task-sprint-picker__required" aria-hidden="true">
            *
          </span>
        ) : null}
      </span>
      {body}
      {hint ? <small className="task-sprint-picker__hint">{hint}</small> : null}
    </div>
  )
}
