import { EnumAppDictionary, type AppDictionaryId } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import {
  EnumSprintPriorityRegistry,
  isSprintPriority,
} from '@/shared/enums/app/modules/tsk/EnumSprintPriority'
import { EnumTaskStatusRegistry, isTaskStatus } from '@/shared/enums/app/modules/tsk/EnumTaskStatus'
import type { BaseTableFilterValues } from '@/shared/types/app/components/structures/table/layout/panels/filters/BaseTableFiltersPanelTypes'
import type { SprintAppliedFilterChip } from '@/shared/utils/modules/tsk/sprint/buildSprintAppliedFilterChips'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Turns applied task filters into removable summary chips. A sprint id shows the sprint name.
 */

type Dictionary = (id: AppDictionaryId, values?: Record<string, string>) => string

const FIELD_LABEL: Record<string, AppDictionaryId> = {
  status: EnumAppDictionary.tsk.TASK_STATUS,
  priority: EnumAppDictionary.tsk.TASK_PRIORITY,
  sprint: EnumAppDictionary.tsk.TASK_SPRINT,
  title: EnumAppDictionary.tsk.TASK_TITLE,
  description: EnumAppDictionary.tsk.TASK_DESCRIPTION,
  startDate: EnumAppDictionary.tsk.TASK_START_DATE,
  dueDate: EnumAppDictionary.tsk.TASK_DUE_DATE,
}

function valueLabel(
  field: string,
  value: string,
  dictionary: Dictionary,
  sprintNames: ReadonlyMap<number, string>,
): string {
  if (field === 'status' && isTaskStatus(value)) {
    return dictionary(EnumTaskStatusRegistry[value].label)
  }

  if (field === 'priority' && isSprintPriority(value)) {
    return dictionary(EnumSprintPriorityRegistry[value].label)
  }

  if (field === 'sprint') {
    return sprintNames.get(Number(value)) ?? value
  }

  return value
}

/**
 * One chip per applied field. The label is the field name plus the chosen values.
 */
export function buildTaskAppliedFilterChips(
  filters: BaseTableFilterValues,
  dictionary: Dictionary,
  sprintNames: ReadonlyMap<number, string>,
): readonly SprintAppliedFilterChip[] {
  return Object.entries(filters).flatMap(([field, values]) => {
    if (values == null || values.length === 0) {
      return []
    }

    const knownLabel = FIELD_LABEL[field]
    const fieldLabel = knownLabel != null ? dictionary(knownLabel) : field
    const valueText = values
      .map((value) => valueLabel(field, value, dictionary, sprintNames))
      .join(', ')

    return [{ id: field, label: `${fieldLabel}: ${valueText}` }]
  })
}
