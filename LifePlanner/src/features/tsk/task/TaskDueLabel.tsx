import { AlertCircle, CalendarClock } from 'lucide-react'
import { BaseTooltip } from '@/components/core/tooltip/BaseTooltip'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { useAppLanguage } from '@/shared/hooks/app/useAppLanguage'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import { formatSprintDate } from '@/shared/utils/modules/tsk/sprint/formatSprintDate'
import { TaskDueKind, resolveTaskDue } from '@/shared/utils/modules/tsk/task/resolveTaskDue'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Relative deadline of a task. Overdue is danger, today is warning, the full date sits in the tip.
 */

export type TaskDueLabelProps = {
  readonly status: string
  readonly dueDate: string | null
  readonly now: Date
  readonly hideEmpty?: boolean
}

export function TaskDueLabel({ status, dueDate, now, hideEmpty = false }: TaskDueLabelProps) {
  const dictionary = useAppDictionary()
  const language = useAppLanguage()
  const due = resolveTaskDue({ status, dueDate }, now)

  if (due.kind === TaskDueKind.NONE) {
    return hideEmpty ? null : (
      <span className="task-due task-due--none">{dictionary(EnumAppDictionary.tsk.TASK_DUE_NONE)}</span>
    )
  }

  const absolute = due.date?.toLocaleDateString(language, { day: 'numeric', month: 'short' }) ?? ''
  let label = absolute

  if (due.kind === TaskDueKind.OVERDUE) {
    label = dictionary(
      due.days === 1 ? EnumAppDictionary.tsk.TASK_DUE_OVERDUE_ONE : EnumAppDictionary.tsk.TASK_DUE_OVERDUE_MANY,
      { count: String(due.days) },
    )
  } else if (due.kind === TaskDueKind.TODAY) {
    label = dictionary(EnumAppDictionary.tsk.TASK_DUE_TODAY)
  } else if (due.kind === TaskDueKind.TOMORROW) {
    label = dictionary(EnumAppDictionary.tsk.TASK_DUE_TOMORROW)
  } else if (due.kind === TaskDueKind.SOON) {
    label = dictionary(EnumAppDictionary.tsk.TASK_DUE_IN_DAYS, { count: String(due.days) })
  }

  const Icon = due.kind === TaskDueKind.OVERDUE ? AlertCircle : CalendarClock
  const tip = formatSprintDate(dueDate, language)

  return (
    <BaseTooltip content={tip} placement="top">
      <span className={joinClassNames('task-due', `task-due--${due.kind}`)}>
        <Icon size={13} strokeWidth={2} aria-hidden="true" />
        {label}
      </span>
    </BaseTooltip>
  )
}
