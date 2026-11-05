import type { ReactNode } from 'react'

/**
 * Created at: 07/09/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseSwitch} boolean toggle control.
 */

export type BaseSwitchProps = {
  readonly checked: boolean
  readonly onCheckedChange: (checked: boolean) => void
  readonly disabled?: boolean
  readonly className?: string
  readonly id?: string
  readonly 'aria-label'?: string
  /** Associates an external label when the switch does not own visible text. */
  readonly 'aria-labelledby'?: string
  /** Visible label for switch-row layout (HTML `.switch-row__txt`). */
  readonly label?: ReactNode
  /** Optional supporting copy under the label (HTML `.switch-row__txt small`). */
  readonly description?: ReactNode
  /**
   * Full-width switch-row: label + description on the left, track on the right.
   * When omitted, row is inferred when `label` or `description` is set.
   */
  readonly row?: boolean
}
