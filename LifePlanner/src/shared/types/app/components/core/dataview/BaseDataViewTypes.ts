import type { ReactNode } from 'react'

/**
 * Created at: 18/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Type definitions for the BaseDataView shell wrapper.
 */

export type BaseDataViewPresentation = 'list' | 'table' | 'cards' | 'kanban' | 'calendar'

export type BaseDataViewProps = {
  readonly header: ReactNode
  readonly body: ReactNode
  readonly footer?: ReactNode
  readonly filtersPanel?: ReactNode
  readonly filtersPanelTitle?: string
  readonly groupsPanel?: ReactNode
  readonly groupsPanelTitle?: string
  readonly settingsPanel?: ReactNode
  readonly settingsPanelTitle?: string
  /** Module accent color — defaults to `--module-accent` or app primary when omitted. */
  readonly accentColor?: string
  readonly className?: string
}
