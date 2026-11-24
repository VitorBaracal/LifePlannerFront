import { AlertCircle, CalendarClock, Check } from 'lucide-react'
import { EnumAppDictionary, type AppDictionaryId } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import {
  resolveTaskOutlook,
  type TaskOutlookPart,
} from '@/shared/utils/modules/tsk/task/resolveTaskOutlook'

/**
 * Created at: 22/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: One line under the task title. Deadline while open, completion once finished, and the start when it is set.
 */

export type TaskDetailOutlookProps = {
  readonly status: string
  readonly priority: string
  readonly startDate: string | null
  readonly dueDate: string | null
  readonly completedAt: string | null
  readonly now: Date
}

export function TaskDetailOutlook({
  status,
  priority,
  startDate,
  dueDate,
  completedAt,
  now,
}: TaskDetailOutlookProps) {
  const dictionary = useAppDictionary()
  const parts = resolveTaskOutlook({ status, priority, startDate, dueDate, completedAt }, now)

  if (parts.length === 0) {
    return null
  }

  const late = parts.some((part) => part.kind === 'due-overdue' || part.kind === 'completed-late')
  const today = parts.some((part) => part.kind === 'due-today')
  const done = parts.some((part) => part.kind.startsWith('completed'))
  const Icon = late ? AlertCircle : done ? Check : CalendarClock

  return (
    <p
      className={joinClassNames(
        'task-detail-outlook',
        late && 'is-late',
        today && 'is-today',
        done && !late && 'is-done',
      )}
    >
      <Icon size={14} strokeWidth={2} aria-hidden="true" />
      {parts.map((part, index) => {
        const sentence = sentenceFor(part)

        return (
          <span key={part.kind}>
            {index > 0 ? <span className="task-detail-outlook__sep">·</span> : null}
            {dictionary(sentence.id, sentence.values)}
          </span>
        )
      })}
    </p>
  )
}

function sentenceFor(part: TaskOutlookPart): { id: AppDictionaryId; values?: Record<string, string> } {
  const count = 'days' in part ? { count: String(part.days) } : undefined

  switch (part.kind) {
    case 'due-none':
      return { id: EnumAppDictionary.tsk.TASK_DUE_NONE }
    case 'due-overdue':
      return {
        id: part.days === 1 ? EnumAppDictionary.tsk.TASK_DUE_OVERDUE_ONE : EnumAppDictionary.tsk.TASK_DUE_OVERDUE_MANY,
        values: count,
      }
    case 'due-today':
      return { id: EnumAppDictionary.tsk.TASK_DUE_TODAY }
    case 'due-tomorrow':
      return { id: EnumAppDictionary.tsk.TASK_DUE_TOMORROW }
    case 'due-until':
      return {
        id: part.days === 1 ? EnumAppDictionary.tsk.TASK_DUE_UNTIL_ONE : EnumAppDictionary.tsk.TASK_DUE_UNTIL_MANY,
        values: count,
      }
    case 'starts-today':
      return { id: EnumAppDictionary.tsk.TASK_OUTLOOK_STARTS_TODAY }
    case 'starts-in':
      return {
        id: part.days === 1 ? EnumAppDictionary.tsk.TASK_OUTLOOK_STARTS_ONE : EnumAppDictionary.tsk.TASK_OUTLOOK_STARTS_MANY,
        values: count,
      }
    case 'running':
      return {
        id: part.days === 1 ? EnumAppDictionary.tsk.TASK_OUTLOOK_RUNNING_ONE : EnumAppDictionary.tsk.TASK_OUTLOOK_RUNNING_MANY,
        values: count,
      }
    case 'completed-today':
      return { id: EnumAppDictionary.tsk.TASK_OUTLOOK_COMPLETED_TODAY }
    case 'completed-ago':
      return {
        id:
          part.days === 1
            ? EnumAppDictionary.tsk.TASK_OUTLOOK_COMPLETED_ONE
            : EnumAppDictionary.tsk.TASK_OUTLOOK_COMPLETED_MANY,
        values: count,
      }
    case 'completed-on-time':
      return { id: EnumAppDictionary.tsk.TASK_OUTLOOK_COMPLETED_ON_TIME }
    case 'completed-early':
      return {
        id:
          part.days === 1
            ? EnumAppDictionary.tsk.TASK_OUTLOOK_COMPLETED_EARLY_ONE
            : EnumAppDictionary.tsk.TASK_OUTLOOK_COMPLETED_EARLY_MANY,
        values: count,
      }
    case 'completed-late':
      return {
        id:
          part.days === 1
            ? EnumAppDictionary.tsk.TASK_OUTLOOK_COMPLETED_LATE_ONE
            : EnumAppDictionary.tsk.TASK_OUTLOOK_COMPLETED_LATE_MANY,
        values: count,
      }
    case 'priority-high':
      return { id: EnumAppDictionary.tsk.PRIORITY_HIGH }
    case 'priority-critical':
      return { id: EnumAppDictionary.tsk.PRIORITY_CRITICAL }
  }
}
