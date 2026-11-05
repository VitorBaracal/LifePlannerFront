import type { ReactNode } from 'react'

/**
 * Created at: 10/09/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseCheckbox} boolean control.
 */

export type BaseCheckboxProps = {
  readonly checked: boolean
  readonly onCheckedChange: (checked: boolean) => void
  readonly disabled?: boolean
  /** Visual and ARIA mixed state (e.g. “select all” when some rows are selected). */
  readonly indeterminate?: boolean
  readonly className?: string
  readonly id?: string
  readonly 'aria-label'?: string
  readonly label?: ReactNode
  /** Optional supporting copy under the label (HTML `.check__txt small`). */
  readonly description?: ReactNode
  /** Renders a full-width padded row with label — for settings lists and drawers. */
  readonly row?: boolean
  /**
   * Compact hit target without visible text (table / card selection).
   * When omitted, bare is inferred when there is no `label` or `description`.
   */
  readonly bare?: boolean
}
