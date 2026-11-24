import type { ReactNode } from 'react'
import type { BaseTableFieldPresentation } from '@/shared/enums/app/components/structures/table/core/EnumBaseTableFieldRegistry'
import type { BaseTableColumnDefinition } from '@/shared/types/app/components/structures/table/core/BaseTableColumnDefinition'

/**
 * Created at: 21/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Type definitions for the table groups drawer panel.
 */

export type BaseTableGroupableColumnOption = {
  readonly id: string
  readonly label: string
  readonly presentation?: BaseTableFieldPresentation
}

export type BaseTableGroupsPanelProps = {
  readonly columns: readonly BaseTableColumnDefinition[]
  readonly icons?: Readonly<Record<string, ReactNode>>
  readonly selectedGroupColumnIds: readonly string[]
  readonly onSelectedGroupColumnIdsChange: (ids: readonly string[]) => void
  readonly className?: string
}
