import { useState, type ReactNode } from 'react'
import { BaseCard } from '@/components/core/cards/BaseCard'
import { BaseTabPanel } from '@/components/core/tabs/BaseTabPanel'
import { BaseTabs } from '@/components/core/tabs/BaseTabs'
import { TaskActivitySection } from '@/features/tsk/task/TaskActivitySection'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import {
  EnumTaskDetailSection,
  getTaskDetailSectionList,
  type TaskDetailSection,
} from '@/shared/enums/app/modules/tsk/EnumTaskDetailSection'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Task detail sections from {@link getTaskDetailSectionList}. One section shows as a card; more become tabs.
 */

function renderSection(
  section: TaskDetailSection,
  task: ResponseGetTaskRowType,
  activityRevision: number,
): ReactNode {
  switch (section) {
    case EnumTaskDetailSection.ACTIVITY:
      return <TaskActivitySection task={task} revision={activityRevision} />
    default:
      return null
  }
}

export type TaskDetailSectionsProps = {
  readonly task: ResponseGetTaskRowType
  readonly activityRevision: number
}

export function TaskDetailSections({ task, activityRevision }: TaskDetailSectionsProps) {
  const dictionary = useAppDictionary()
  const sections = getTaskDetailSectionList()
  const [active, setActive] = useState<TaskDetailSection>(sections[0]?.id ?? EnumTaskDetailSection.ACTIVITY)

  if (sections.length === 0) {
    return null
  }

  if (sections.length === 1) {
    const [section] = sections

    return (
      <BaseCard as="article" padding="md" aria-label={dictionary(section.label)}>
        <h2 className="record-detail-section__title">{dictionary(section.label)}</h2>
        {renderSection(section.id, task, activityRevision)}
      </BaseCard>
    )
  }

  return (
    <BaseCard as="article" padding="md" aria-label={dictionary(EnumAppDictionary.tsk.TASK_SECTIONS)}>
      <BaseTabs
        aria-label={dictionary(EnumAppDictionary.tsk.TASK_SECTIONS)}
        value={active}
        tabs={sections.map((section) => ({ id: section.id, label: dictionary(section.label) }))}
        onChange={setActive}
      >
        {(activeId) => (
          <BaseTabPanel tabId={activeId}>{renderSection(activeId, task, activityRevision)}</BaseTabPanel>
        )}
      </BaseTabs>
    </BaseCard>
  )
}
