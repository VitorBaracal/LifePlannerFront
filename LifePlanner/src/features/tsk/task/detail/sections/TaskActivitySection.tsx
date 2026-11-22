import { CheckCircle2, Pencil, Plus } from 'lucide-react'
import { RecordActivity } from '@/components/shared/panel/RecordActivity'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'
import { buildTaskActivity, TaskActivityKind } from '@/shared/utils/modules/tsk/task/buildTaskActivity'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Task activity section. Creation, last update, and completion, newest first.
 */

const ICON_PROPS = { size: 14, strokeWidth: 2, 'aria-hidden': true as const }

const ACTIVITY_VIEW = {
  [TaskActivityKind.CREATED]: { icon: <Plus {...ICON_PROPS} />, label: EnumAppDictionary.tsk.TASK_ACTIVITY_CREATED },
  [TaskActivityKind.UPDATED]: { icon: <Pencil {...ICON_PROPS} />, label: EnumAppDictionary.tsk.TASK_ACTIVITY_UPDATED },
  [TaskActivityKind.COMPLETED]: {
    icon: <CheckCircle2 {...ICON_PROPS} />,
    label: EnumAppDictionary.tsk.TASK_ACTIVITY_COMPLETED,
  },
}

export type TaskActivitySectionProps = {
  readonly task: ResponseGetTaskRowType
}

export function TaskActivitySection({ task }: TaskActivitySectionProps) {
  const dictionary = useAppDictionary()

  return (
    <RecordActivity
      items={buildTaskActivity(task).map((entry) => ({
        id: entry.kind,
        icon: ACTIVITY_VIEW[entry.kind].icon,
        label: dictionary(ACTIVITY_VIEW[entry.kind].label),
        at: entry.at,
        tone: entry.kind === TaskActivityKind.COMPLETED ? 'completed' : undefined,
      }))}
    />
  )
}
