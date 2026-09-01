import type { ReactNode } from 'react'

/**
 * Created at: 01/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Type definitions for the data table shell wrapper.
 */

export type BaseTableShellProps = {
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
