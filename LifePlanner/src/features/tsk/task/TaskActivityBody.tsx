import { Info } from 'lucide-react'
import { BaseAvatar } from '@/components/core/avatar/BaseAvatar'
import { BaseTooltip } from '@/components/core/tooltip/BaseTooltip'
import { TskOptionPill } from '@/components/modules/tsk/dropdown/TskOptionPill'
import { SprintPriorityIcon } from '@/features/tsk/sprint/SprintPriorityIcon'
import { TaskStatusIcon } from '@/features/tsk/task/TaskStatusIcon'
import { useAuth } from '@/app/providers/UseAuth'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { EnumTaskActivityAction } from '@/shared/enums/app/modules/tsk/EnumTaskActivityAction'
import { isSprintPriority } from '@/shared/enums/app/modules/tsk/EnumSprintPriority'
import { isTaskStatus } from '@/shared/enums/app/modules/tsk/EnumTaskStatus'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { useAppLanguage } from '@/shared/hooks/app/useAppLanguage'
import type { ResponseGetTaskActivityLogRowType } from '@/shared/types/api/modules/tsk/taskActivityLog/webServiceGetTaskActivityLog/types/ResponseGetTaskActivityLogRowType'
import {
  buildTaskActivityChanges,
  resolveTaskActivityActorName,
  type TaskActivityChangeView,
  type TaskActivityPill,
} from '@/shared/utils/modules/tsk/task/mapTaskActivityLog'

/**
 * Created at: 30/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Middle line of a task activity entry. Actor, changed-to phrase, new value pill, and previous-value tip.
 */

export type TaskActivityBodyProps = {
  readonly row: ResponseGetTaskActivityLogRowType
}

export function TaskActivityBody({ row }: TaskActivityBodyProps) {
  const dictionary = useAppDictionary()
  const language = useAppLanguage()
  const { session } = useAuth()
  const actorName = resolveTaskActivityActorName(
    row.user,
    session?.user,
    dictionary(EnumAppDictionary.tsk.TASK_ACTIVITY_SOMEONE),
  )
  const changes = buildTaskActivityChanges(row.action, row.changes ?? [], dictionary, language)

  if (changes.length === 0) {
    return (
      <div className="task-activity-body">
        <p className="task-activity-body__line">
          <BaseAvatar size="sm" name={actorName} decorative className="task-activity-body__avatar" />
          <strong className="task-activity-body__actor">{actorName}</strong>
          <span className="task-activity-body__verb">
            {row.action === EnumTaskActivityAction.CREATED
              ? dictionary(EnumAppDictionary.tsk.TASK_ACTIVITY_CREATED_BY)
              : dictionary(EnumAppDictionary.tsk.TASK_ACTIVITY_UPDATED).toLowerCase()}
          </span>
        </p>
      </div>
    )
  }

  return (
    <div className="task-activity-body">
      {changes.map((change, index) => (
        <TaskActivityChangeLine
          key={`${row.id}-${change.field}`}
          actorName={actorName}
          change={change}
          showActor={index === 0}
        />
      ))}
    </div>
  )
}

type TaskActivityChangeLineProps = {
  readonly actorName: string
  readonly change: TaskActivityChangeView
  readonly showActor: boolean
}

function TaskActivityChangeLine({ actorName, change, showActor }: TaskActivityChangeLineProps) {
  const dictionary = useAppDictionary()

  return (
    <p className="task-activity-body__line">
      {showActor ? (
        <>
          <BaseAvatar size="sm" name={actorName} decorative className="task-activity-body__avatar" />
          <strong className="task-activity-body__actor">{actorName}</strong>
        </>
      ) : (
        <span className="task-activity-body__actor-spacer" aria-hidden="true" />
      )}
      <span className="task-activity-body__verb">
        {dictionary(EnumAppDictionary.tsk.TASK_ACTIVITY_CHANGED_TO, {
          field: change.fieldLabel.toLowerCase(),
        })}
      </span>
      <ActivityPill pill={change.to} />
      <BaseTooltip
        content={dictionary(EnumAppDictionary.tsk.TASK_ACTIVITY_PREVIOUS, {
          value: change.from.label,
        })}
      >
        <button type="button" className="task-activity-body__info" aria-label={change.from.label}>
          <Info size={12} strokeWidth={2} aria-hidden="true" />
        </button>
      </BaseTooltip>
    </p>
  )
}

function ActivityPill({ pill }: { readonly pill: TaskActivityPill }) {
  if (pill.kind === 'status' && pill.value != null && isTaskStatus(pill.value)) {
    return (
      <TskOptionPill tone={pill.tone} icon={<TaskStatusIcon status={pill.value} />}>
        {pill.label}
      </TskOptionPill>
    )
  }

  if (pill.kind === 'priority' && pill.value != null && isSprintPriority(pill.value)) {
    return (
      <TskOptionPill tone={pill.tone} icon={<SprintPriorityIcon priority={pill.value} />}>
        {pill.label}
      </TskOptionPill>
    )
  }

  return <TskOptionPill>{pill.label}</TskOptionPill>
}
