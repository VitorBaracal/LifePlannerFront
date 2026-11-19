import { EnumAppDictionary, type AppDictionaryId } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import {
  EnumSprintPriorityRegistry,
  isSprintPriority,
} from '@/shared/enums/app/modules/tsk/EnumSprintPriority'
import {
  EnumSprintStatusRegistry,
  isSprintStatus,
} from '@/shared/enums/app/modules/tsk/EnumSprintStatus'
import type { WebServiceFilterStructureDataType } from '@/shared/types/api/core/structures/WebServiceFilterFieldDefinitionType'
import type { BaseTableFilterValues } from '@/shared/types/app/components/structures/table/layout/panels/filters/BaseTableFiltersPanelTypes'

/**
 * Created at: 18/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Turns applied sprint filters into removable summary chips.
 */

export type SprintAppliedFilterChip = {
  readonly id: string
  readonly label: string
}

type Dictionary = (id: AppDictionaryId, values?: Record<string, string>) => string

const FIELD_LABEL: Record<string, AppDictionaryId> = {
  status: EnumAppDictionary.tsk.SPRINT_STATUS,
  priority: EnumAppDictionary.tsk.SPRINT_PRIORITY,
  name: EnumAppDictionary.tsk.SPRINT_NAME,
  description: EnumAppDictionary.tsk.SPRINT_DESCRIPTION,
  startDate: EnumAppDictionary.tsk.SPRINT_START_DATE,
  dueDate: EnumAppDictionary.tsk.SPRINT_DUE_DATE,
}

function valueLabel(field: string, value: string, dictionary: Dictionary): string {
  if (field === 'status' && isSprintStatus(value)) {
    return dictionary(EnumSprintStatusRegistry[value].label)
  }

  if (field === 'priority' && isSprintPriority(value)) {
    return dictionary(EnumSprintPriorityRegistry[value].label)
  }

  return value
}

/**
 * One chip per applied field. The label is the field name plus the chosen values.
 */
export function buildSprintAppliedFilterChips(
  filters: BaseTableFilterValues,
  structure: WebServiceFilterStructureDataType | null,
  dictionary: Dictionary,
): readonly SprintAppliedFilterChip[] {
  const fieldNames = new Map<string, string>()

  for (const field of [...(structure?.entityFilters ?? []), ...(structure?.dateFilters ?? [])]) {
    fieldNames.set(field.name, field.name)
  }

  return Object.entries(filters).flatMap(([field, values]) => {
    if (values == null || values.length === 0) {
      return []
    }

    const knownLabel = FIELD_LABEL[field]
    const fieldLabel = knownLabel != null ? dictionary(knownLabel) : (fieldNames.get(field) ?? field)
    const valueText = values.map((value) => valueLabel(field, value, dictionary)).join(', ')

    return [{ id: field, label: `${fieldLabel}: ${valueText}` }]
  })
}
