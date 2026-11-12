import type { ReactNode } from 'react'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseFilterChip} removable filter summary chip.
 */

export type BaseFilterChipProps = {
  readonly removeAriaLabel?: string
  readonly value?: string
  readonly disabled?: boolean
  readonly children?: ReactNode
  readonly label?: string
  readonly detail?: string
  readonly onRemove?: () => void
  readonly className?: string
}
