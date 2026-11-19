import { Calendar, CalendarClock, Flag, CircleDot } from 'lucide-react'
import { RecordDetailDrawer } from '@/components/shared/drawer/RecordDetailDrawer'
import { SprintProgressBar } from '@/features/tsk/sprint/SprintProgressBar'
import { SprintTaskList } from '@/features/tsk/sprint/SprintTaskList'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { useAppLanguage } from '@/shared/hooks/app/useAppLanguage'
import type { ResponseGetSprintRowType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/types/ResponseGetSprintRowType'
import { formatSprintDate } from '@/shared/utils/modules/tsk/sprint/formatSprintDate'
import type { SprintProgress } from '@/shared/utils/modules/tsk/sprint/resolveSprintProgress'
import {
  SprintPriorityBadge,
  SprintStatusBadge,
} from '@/features/tsk/sprint/SprintFieldBadge'

/**
 * Created at: 15/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Sprint detail sheet. Sprint fields, process progress, and the tasks of that sprint.
 */

export type SprintDetailDrawerProps = {
  readonly sprint: ResponseGetSprintRowType | null
  readonly progress?: SprintProgress
  readonly onClose: () => void
}

export function SprintDetailDrawer({ sprint, progress, onClose }: SprintDetailDrawerProps) {
  const dictionary = useAppDictionary()
  const language = useAppLanguage()

  return (
    <RecordDetailDrawer
      open={sprint != null}
      title={sprint?.name ?? ''}
      onClose={onClose}
      rows={
        sprint == null
          ? []
          : [
              {
                id: 'status',
                icon: <CircleDot size={16} strokeWidth={2} />,
                label: dictionary(EnumAppDictionary.tsk.SPRINT_STATUS),
                value: <SprintStatusBadge status={sprint.status} />,
              },
              {
                id: 'priority',
                icon: <Flag size={16} strokeWidth={2} />,
                label: dictionary(EnumAppDictionary.tsk.SPRINT_PRIORITY),
                value: <SprintPriorityBadge priority={sprint.priority} />,
              },
              {
                id: 'start',
                icon: <Calendar size={16} strokeWidth={2} />,
                label: dictionary(EnumAppDictionary.tsk.SPRINT_START_DATE),
                value: formatSprintDate(sprint.startDate, language),
              },
              {
                id: 'due',
                icon: <CalendarClock size={16} strokeWidth={2} />,
                label: dictionary(EnumAppDictionary.tsk.SPRINT_DUE_DATE),
                value: formatSprintDate(sprint.dueDate, language),
              },
              {
                id: 'created',
                icon: <Calendar size={16} strokeWidth={2} />,
                label: dictionary(EnumAppDictionary.tsk.SPRINT_CREATED_AT),
                value: formatSprintDate(sprint.createdAt, language),
              },
            ]
      }
    >
      {sprint == null ? null : (
        <>
          {sprint.description ? (
            <p className="sprint-detail__description">{sprint.description}</p>
          ) : null}
          {progress ? <SprintProgressBar progress={progress} /> : null}
          <SprintTaskList sprintId={sprint.id} />
        </>
      )}
    </RecordDetailDrawer>
  )
}
