import { CheckCircle2, Pencil, Plus } from 'lucide-react'
import { RecordActivity } from '@/components/shared/panel/RecordActivity'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import type { ResponseGetSprintRowType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/types/ResponseGetSprintRowType'
import { buildSprintActivity, SprintActivityKind } from '@/shared/utils/modules/tsk/sprint/buildSprintActivity'

/**
 * Created at: 22/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Sprint activity list. Creation, last update, and completion, newest first.
 */

const ICON_PROPS = { size: 14, strokeWidth: 2, 'aria-hidden': true as const }

const ACTIVITY_VIEW = {
  [SprintActivityKind.CREATED]: {
    icon: <Plus {...ICON_PROPS} />,
    label: EnumAppDictionary.tsk.SPRINT_ACTIVITY_CREATED,
  },
  [SprintActivityKind.UPDATED]: {
    icon: <Pencil {...ICON_PROPS} />,
    label: EnumAppDictionary.tsk.SPRINT_ACTIVITY_UPDATED,
  },
  [SprintActivityKind.COMPLETED]: {
    icon: <CheckCircle2 {...ICON_PROPS} />,
    label: EnumAppDictionary.tsk.SPRINT_ACTIVITY_COMPLETED,
  },
}

export type SprintDetailActivityProps = {
  readonly sprint: ResponseGetSprintRowType
}

export function SprintDetailActivity({ sprint }: SprintDetailActivityProps) {
  const dictionary = useAppDictionary()

  return (
    <RecordActivity
      items={buildSprintActivity(sprint).map((entry) => ({
        id: entry.kind,
        icon: ACTIVITY_VIEW[entry.kind].icon,
        label: dictionary(ACTIVITY_VIEW[entry.kind].label),
        at: entry.at,
        tone: entry.kind === SprintActivityKind.COMPLETED ? 'completed' : undefined,
      }))}
    />
  )
}
