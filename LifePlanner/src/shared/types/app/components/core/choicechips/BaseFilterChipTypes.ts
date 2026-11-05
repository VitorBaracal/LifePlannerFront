import type { ReactNode } from 'react'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseFilterChip} removable filter summary chip.
 */

export type BaseFilterChipProps = {
  /**
   * Filter criterion name shown before an optional bold value
   * (e.g. `"Status"` → `Status: Em andamento`). Ignored when `children` is set.
   */
  readonly label?: string
  /**
   * Full chip text content when the default `label` / `value` layout is not enough.
   * When set, `label`, `value`, and `detail` are not rendered.
   */
  readonly children?: ReactNode
  /**
   * Bold value segment after the label (e.g. `"Em andamento"`).
   * Takes precedence over `detail` when both are set.
   */
  readonly value?: string
  /**
   * Alias for {@link BaseFilterChipProps.value}.
   */
  readonly detail?: string
  /**
   * Called when the remove (×) control is activated.
   * The remove button is omitted when this is undefined.
   */
  readonly onRemove?: () => void
  /**
   * Accessible name for the remove button. Defaults to `Remove filter {label}`
   * when `label` is set, otherwise `"Remove filter"`.
   */
  readonly removeAriaLabel?: string
  readonly disabled?: boolean
  readonly className?: string
}
