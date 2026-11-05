import type { ReactNode } from 'react'

/**
 * Created at: 18/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Type definitions for the BaseDataView shell wrapper.
 */

export type BaseDataViewPresentation =
  | 'table'
  | 'list'
  | 'cards'
  | 'kanban'
  | 'calendar'
  | 'timeline'
  | 'chart'

export type BaseDataViewProps = {
  readonly header: ReactNode
  readonly body: ReactNode
  /**
   * Active presentation. When set, the shell hides the footer for forms that
   * must not paginate (kanban, calendar, timeline, chart). Omit to always honor `footer`.
   */
  readonly presentation?: BaseDataViewPresentation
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
