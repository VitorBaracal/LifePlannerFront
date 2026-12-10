import { useState, type MouseEvent } from 'react'
import { BaseTooltip } from '@/components/core/tooltip/BaseTooltip'
import { SprintPriorityIcon } from '@/features/tsk/sprint/SprintPriorityIcon'
import { TaskStatusIcon } from '@/features/tsk/task/TaskStatusIcon'
import {
  EnumSprintPriorityRegistry,
  isSprintPriority,
} from '@/shared/enums/app/modules/tsk/EnumSprintPriority'
import {
  EnumTaskStatus,
  EnumTaskStatusRegistry,
  isTaskStatus,
} from '@/shared/enums/app/modules/tsk/EnumTaskStatus'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'
import {
  getBaseTablePriorityBadgeClassName,
  getBaseTableStatusBadgeClassName,
  normalizeBaseTableFieldToken,
} from '@/shared/utils/components/structures/table/core/baseTableFieldBadgeHelpers'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 01/12/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Task chip on the collection calendar: title, sprint, and status/priority marks, tinted by priority.
 */

export type TaskCalendarEventProps = {
  readonly task: ResponseGetTaskRowType
  readonly sprintName?: string
}

type TipZone = 'title' | 'sprint' | 'status' | 'priority'

export function TaskCalendarEvent({ task, sprintName }: TaskCalendarEventProps) {
  const dictionary = useAppDictionary()
  const priorityToken =
    isSprintPriority(task.priority) ? normalizeBaseTableFieldToken(task.priority) : 'medium'
  const closed =
    task.status === EnumTaskStatus.FINISHED || task.status === EnumTaskStatus.CANCELLED
  const statusLabel = isTaskStatus(task.status)
    ? dictionary(EnumTaskStatusRegistry[task.status].label)
    : null
  const priorityLabel = isSprintPriority(task.priority)
    ? dictionary(EnumSprintPriorityRegistry[task.priority].label)
    : null
  const titleTip = task.title
  const sprintTip = sprintName ?? null
  const defaultTip = [titleTip, sprintTip].filter(Boolean).join(' · ')
  const [tip, setTip] = useState(defaultTip)

  function resolveTip(target: EventTarget | null): string {
    if (!(target instanceof Element)) {
      return defaultTip
    }

    const zone = target.closest('[data-calendar-tip]')?.getAttribute('data-calendar-tip') as
      | TipZone
      | null
      | undefined

    if (zone === 'status' && statusLabel != null && statusLabel !== '') {
      return statusLabel
    }

    if (zone === 'priority' && priorityLabel != null && priorityLabel !== '') {
      return priorityLabel
    }

    if (zone === 'sprint' && sprintTip != null && sprintTip !== '') {
      return sprintTip
    }

    if (zone === 'title') {
      return titleTip
    }

    return defaultTip
  }

  function handleMouseMove(event: MouseEvent<HTMLSpanElement>) {
    const next = resolveTip(event.target)
    setTip((current) => (current === next ? current : next))
  }

  return (
    <BaseTooltip
      content={tip}
      followCursor
      placement="bottom"
      className="task-calendar-event-tip"
    >
      <span
        className={joinClassNames(
          'task-calendar-event',
          `task-calendar-event--priority-${priorityToken}`,
          closed && 'task-calendar-event--closed',
        )}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseMove}
      >
        <span className="task-calendar-event__accent" aria-hidden="true" />
        <span className="task-calendar-event__body">
          <span className="task-calendar-event__title" data-calendar-tip="title">
            {task.title}
          </span>
          {sprintName ? (
            <span className="task-calendar-event__sprint" data-calendar-tip="sprint">
              {sprintName}
            </span>
          ) : null}
          <span className="task-calendar-event__marks">
            {isTaskStatus(task.status) ? (
              <span
                className={joinClassNames(
                  'task-calendar-event__mark',
                  getBaseTableStatusBadgeClassName(task.status),
                )}
                data-calendar-tip="status"
              >
                <TaskStatusIcon status={task.status} />
              </span>
            ) : null}
            {isSprintPriority(task.priority) ? (
              <span
                className={joinClassNames(
                  'task-calendar-event__mark',
                  getBaseTablePriorityBadgeClassName(task.priority),
                )}
                data-calendar-tip="priority"
              >
                <SprintPriorityIcon priority={task.priority} />
              </span>
            ) : null}
          </span>
        </span>
      </span>
    </BaseTooltip>
  )
}
