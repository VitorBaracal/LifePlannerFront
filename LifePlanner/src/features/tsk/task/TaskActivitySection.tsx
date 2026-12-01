import { CheckCircle2, Flag, Paperclip, Pencil, Play, Plus, RefreshCw, Square, StickyNote } from 'lucide-react'
import type { ReactNode } from 'react'
import { BaseSkeleton } from '@/components/core/skeleton/BaseSkeleton'
import { RecordActivity } from '@/components/shared/panel/RecordActivity'
import { TaskActivityBody } from '@/features/tsk/task/TaskActivityBody'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { EnumTaskActivityAction } from '@/shared/enums/app/modules/tsk/EnumTaskActivityAction'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { useTaskActivityLog } from '@/shared/hooks/modules/tsk/task/useTaskActivityLog'
import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'
import {
  parseTaskActivityInstant,
  resolveTaskActivityMarkerTone,
} from '@/shared/utils/modules/tsk/task/mapTaskActivityLog'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Task activity section. One row per getTaskActivityLog entry, newest first.
 */

const ICON_PROPS = { size: 14, strokeWidth: 2, 'aria-hidden': true as const }

const ACTION_ICON: Record<string, ReactNode> = {
  [EnumTaskActivityAction.CREATED]: <Plus {...ICON_PROPS} />,
  [EnumTaskActivityAction.UPDATED]: <Pencil {...ICON_PROPS} />,
  [EnumTaskActivityAction.STATUS_CHANGED]: <RefreshCw {...ICON_PROPS} />,
  [EnumTaskActivityAction.PRIORITY_CHANGED]: <Flag {...ICON_PROPS} />,
  [EnumTaskActivityAction.FINISHED]: <CheckCircle2 {...ICON_PROPS} />,
  [EnumTaskActivityAction.ATTACHMENT_ADDED]: <Paperclip {...ICON_PROPS} />,
  [EnumTaskActivityAction.NOTE_ADDED]: <StickyNote {...ICON_PROPS} />,
  [EnumTaskActivityAction.CHECKPOINT_STARTED]: <Play {...ICON_PROPS} />,
  [EnumTaskActivityAction.CHECKPOINT_ENDED]: <Square {...ICON_PROPS} />,
}

export type TaskActivitySectionProps = {
  readonly task: ResponseGetTaskRowType
  readonly revision: number
}

export function TaskActivitySection({ task, revision }: TaskActivitySectionProps) {
  const dictionary = useAppDictionary()
  const activity = useTaskActivityLog(task.id, revision)

  if (activity.phase === 'loading') {
    return (
      <div className="task-activity__loading" aria-busy="true">
        <BaseSkeleton variant="text" width="46%" />
        <BaseSkeleton variant="text" width="62%" />
        <BaseSkeleton variant="text" width="38%" />
      </div>
    )
  }

  if (activity.phase === 'error') {
    return (
      <p className="task-activity__message task-activity__message--error">
        {dictionary(EnumAppDictionary.tsk.TASK_ACTIVITY_FAILED)}
      </p>
    )
  }

  const items = activity.rows.flatMap((row) => {
    const at = parseTaskActivityInstant(row.createdAt)

    if (at == null) {
      return []
    }

    return [
      {
        id: String(row.id),
        icon: ACTION_ICON[row.action] ?? <Pencil {...ICON_PROPS} />,
        detail: <TaskActivityBody row={row} />,
        at,
        tone: resolveTaskActivityMarkerTone(row.action, row.changes),
      },
    ]
  })

  if (items.length === 0) {
    return <p className="task-activity__message">{dictionary(EnumAppDictionary.tsk.TASK_ACTIVITY_EMPTY)}</p>
  }

  return <RecordActivity items={items} />
}
