import type { BaseDataViewPresentation } from '@/shared/types/app/components/structures/dataview/BaseDataViewTypes'

/**
 * Created at: 20/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Static presentation catalog for BaseDataView header view switcher.
 */

export type BaseDataViewPresentationOption = {
  readonly id: BaseDataViewPresentation
  readonly label: string
}

export const BASE_DATA_VIEW_PRESENTATION_OPTIONS: readonly BaseDataViewPresentationOption[] = [
  { id: 'table', label: 'Table' },
  { id: 'list', label: 'List' },
  { id: 'cards', label: 'Cards' },
  { id: 'kanban', label: 'Kanban' },
  { id: 'calendar', label: 'Calendar' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'chart', label: 'Chart' },
]
