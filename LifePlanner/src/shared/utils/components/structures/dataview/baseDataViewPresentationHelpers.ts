import type { BaseDataViewPresentation } from '@/shared/types/app/components/structures/dataview/BaseDataViewTypes'
import { BASE_DATA_VIEW_PRESENTATION_OPTIONS } from '@/shared/utils/components/structures/dataview/layout/header/baseDataViewPresentationSwitcherHelpers'

/**
 * Created at: 20/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Helpers for BaseDataView presentation labels and availability checks.
 */

const IMPLEMENTED_PRESENTATIONS = new Set<BaseDataViewPresentation>([
  'table',
  'list',
  'cards',
  'kanban',
  'calendar',
  'timeline',
  'chart',
])

/**
 * Returns whether a presentation mode is implemented in {@link BaseDataViewPresentationRenderer}.
 */
export function isBaseDataViewPresentationImplemented(
  presentation: BaseDataViewPresentation,
): boolean {
  return IMPLEMENTED_PRESENTATIONS.has(presentation)
}

/**
 * Builds the placeholder label for presentations that are not implemented yet.
 */
export function getBaseDataViewPresentationComingSoonLabel(
  presentation: BaseDataViewPresentation,
): string {
  const option = BASE_DATA_VIEW_PRESENTATION_OPTIONS.find((entry) => entry.id === presentation)
  const label = option?.label ?? presentation

  return `${label} view coming soon.`
}
