import type { ReactNode } from 'react'
import type { BaseDataViewPresentation } from '@/shared/types/app/components/structures/dataview/BaseDataViewTypes'

/**
 * Created at: 18/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Type definitions for the BaseDataView header and toolbar.
 */

export type BaseDataViewHeaderSearchProps = {
  readonly value: string
  readonly onChange: (value: string) => void
  readonly placeholder?: string
}

export type BaseDataViewHeaderProps = {
  readonly title: ReactNode
  readonly search?: BaseDataViewHeaderSearchProps
  readonly presentation?: BaseDataViewPresentation
  readonly onPresentationChange?: (presentation: BaseDataViewPresentation) => void
  /** When true, highlights the groups drawer trigger with the module accent. */
  readonly hasActiveGroups?: boolean
  readonly primaryActionLabel?: string
  readonly onPrimaryActionClick?: () => void
  readonly className?: string
}

export type BaseDataViewHeaderToolbarProps = {
  readonly search?: BaseDataViewHeaderSearchProps
  readonly presentation?: BaseDataViewPresentation
  readonly onPresentationChange?: (presentation: BaseDataViewPresentation) => void
  readonly hasActiveGroups?: boolean
  readonly primaryActionLabel?: string
  readonly onPrimaryActionClick?: () => void
  readonly className?: string
}

export type BaseDataViewPresentationSwitcherProps = {
  readonly value: BaseDataViewPresentation
  readonly onChange: (presentation: BaseDataViewPresentation) => void
  readonly className?: string
}

export type BaseDataViewHeaderDrawerToolsProps = {
  readonly presentation?: BaseDataViewPresentation
  readonly hasActiveGroups?: boolean
  readonly className?: string
}

export type BaseDataViewHeaderPrimaryActionProps = {
  readonly label?: string
  readonly onClick?: () => void
  readonly className?: string
}
