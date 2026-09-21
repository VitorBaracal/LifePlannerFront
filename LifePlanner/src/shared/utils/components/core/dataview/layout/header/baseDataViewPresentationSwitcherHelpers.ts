import type { BaseDataViewPresentation } from '@/shared/types/app/components/core/dataview/BaseDataViewTypes'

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
  { id: 'list', label: 'List' },
  { id: 'table', label: 'Table' },
  { id: 'cards', label: 'Cards' },
  { id: 'kanban', label: 'Kanban' },
  { id: 'calendar', label: 'Calendar' },
]
