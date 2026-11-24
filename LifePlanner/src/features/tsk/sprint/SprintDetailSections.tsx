import { useState } from 'react'
import { Activity, LayoutDashboard, ListTodo } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { BaseCard } from '@/components/core/cards/BaseCard'
import { BaseTabPanel } from '@/components/core/tabs/BaseTabPanel'
import { BaseTabs } from '@/components/core/tabs/BaseTabs'
import { SprintDetailActivity } from '@/features/tsk/sprint/SprintDetailActivity'
import { SprintTaskBoard } from '@/features/tsk/sprint/SprintTaskBoard'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { useLocalizedPath } from '@/shared/hooks/app/useLocalizedPath'
import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'
import type { ResponseGetSprintRowType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/types/ResponseGetSprintRowType'
import { buildTaskScreenPath } from '@/shared/utils/modules/tsk/task/taskScreenPath'

/**
 * Created at: 22/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Sprint tasks and activity. The dashboard tab stays empty for now.
 */

const SprintDetailTab = {
  TASKS: 'tasks',
  ACTIVITY: 'activity',
  DASHBOARD: 'dashboard',
} as const

type SprintDetailTab = (typeof SprintDetailTab)[keyof typeof SprintDetailTab]

const ICON_PROPS = { size: 16, strokeWidth: 2, 'aria-hidden': true as const }

export type SprintDetailSectionsProps = {
  readonly sprint: ResponseGetSprintRowType
}

export function SprintDetailSections({ sprint }: SprintDetailSectionsProps) {
  const dictionary = useAppDictionary()
  const navigate = useNavigate()
  const localize = useLocalizedPath()
  const [now] = useState(() => new Date())
  const [active, setActive] = useState<SprintDetailTab>(SprintDetailTab.TASKS)

  function openTask(task: ResponseGetTaskRowType) {
    navigate(localize(buildTaskScreenPath(task.id)))
  }

  return (
    <section className="sprint-detail-sections" aria-label={dictionary(EnumAppDictionary.tsk.SPRINT_SECTIONS)}>
      <BaseTabs
        aria-label={dictionary(EnumAppDictionary.tsk.SPRINT_SECTIONS)}
        value={active}
        tabs={[
          {
            id: SprintDetailTab.TASKS,
            label: dictionary(EnumAppDictionary.tsk.SPRINT_TASKS),
            icon: <ListTodo {...ICON_PROPS} />,
          },
          {
            id: SprintDetailTab.ACTIVITY,
            label: dictionary(EnumAppDictionary.tsk.TASK_SECTION_ACTIVITY),
            icon: <Activity {...ICON_PROPS} />,
          },
          {
            id: SprintDetailTab.DASHBOARD,
            label: dictionary(EnumAppDictionary.tsk.TASK_VIEW_DASHBOARD),
            icon: <LayoutDashboard {...ICON_PROPS} />,
          },
        ]}
        onChange={setActive}
      >
        <BaseTabPanel tabId={SprintDetailTab.TASKS}>
          <SprintTaskBoard
            sprintId={sprint.id}
            now={now}
            sprintName={sprint.name}
            onOpen={openTask}
          />
        </BaseTabPanel>
        <BaseTabPanel tabId={SprintDetailTab.ACTIVITY}>
          <BaseCard padding="md">
            <SprintDetailActivity sprint={sprint} />
          </BaseCard>
        </BaseTabPanel>
        <BaseTabPanel tabId={SprintDetailTab.DASHBOARD} />
      </BaseTabs>
    </section>
  )
}
