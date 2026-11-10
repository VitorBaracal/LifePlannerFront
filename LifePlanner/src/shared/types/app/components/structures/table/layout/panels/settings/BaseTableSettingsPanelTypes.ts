import type { BaseTableColumnDef } from '@/shared/types/app/components/structures/table/core/BaseTableTypes'

/**
 * Created at: 07/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Type definitions for the data table customize-view settings panel.
 */
export type BaseTableSettingsPanelView = 'menu' | 'fields' | 'export'

export type BaseTableSettingsPanelProps<TRow> = {
  readonly columns: readonly BaseTableColumnDef<TRow>[]
  readonly visibleColumnIds: readonly string[]
  readonly onVisibleColumnIdsChange: (nextIds: readonly string[]) => void
  readonly showSubtasks: boolean
  readonly onShowSubtasksChange: (value: boolean) => void
  readonly isDefaultView: boolean
  readonly onIsDefaultViewChange: (value: boolean) => void
  readonly onExportCsv?: () => void
  readonly onViewChange?: (view: BaseTableSettingsPanelView) => void
  readonly className?: string
}

export type BaseTableDrawerNavigation = {
  readonly showBack: boolean
  readonly onBack?: () => void
  readonly titleOverride?: string
}
