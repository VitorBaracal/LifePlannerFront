import { EnumAppDictionary, type AppDictionaryId } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import type { BaseDataViewPresentation } from '@/shared/types/app/components/structures/dataview/BaseDataViewTypes'

/**
 * Created at: 20/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Static presentation catalog for BaseDataView header view switcher.
 */

export type BaseDataViewPresentationOption = {
  readonly id: BaseDataViewPresentation
  readonly label: AppDictionaryId
}

export const BASE_DATA_VIEW_PRESENTATION_OPTIONS: readonly BaseDataViewPresentationOption[] = [
  { id: 'table', label: EnumAppDictionary.structures.DATAVIEW_TABLE },
  { id: 'list', label: EnumAppDictionary.structures.DATAVIEW_LIST },
  { id: 'cards', label: EnumAppDictionary.structures.DATAVIEW_CARDS },
  { id: 'kanban', label: EnumAppDictionary.structures.DATAVIEW_KANBAN },
  { id: 'calendar', label: EnumAppDictionary.structures.DATAVIEW_CALENDAR },
  { id: 'timeline', label: EnumAppDictionary.structures.DATAVIEW_TIMELINE },
  { id: 'chart', label: EnumAppDictionary.structures.DATAVIEW_CHART },
]

/**
 * Returns the full switcher catalog, or the subset a screen asked to offer, in that order.
 */
export function resolveBaseDataViewPresentationOptions(
  presentations?: readonly BaseDataViewPresentation[],
): readonly BaseDataViewPresentationOption[] {
  if (presentations == null || presentations.length === 0) {
    return BASE_DATA_VIEW_PRESENTATION_OPTIONS
  }

  const byId = new Map(BASE_DATA_VIEW_PRESENTATION_OPTIONS.map((option) => [option.id, option]))

  return presentations.flatMap((id) => {
    const option = byId.get(id)
    return option == null ? [] : [option]
  })
}
