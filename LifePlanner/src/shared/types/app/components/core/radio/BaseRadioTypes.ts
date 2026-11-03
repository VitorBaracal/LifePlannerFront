import type { ReactNode } from 'react'

/**
 * Created at: 03/11/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseRadio} single-choice control.
 */

export type BaseRadioProps = {
  /** Option value submitted when this radio is selected. */
  readonly value: string
  /**
   * Controlled checked state for standalone use.
   * Inside {@link BaseRadioGroup}, selection comes from the group `value` instead.
   */
  readonly checked?: boolean
  /**
   * Called with `true` when the user selects this radio (standalone).
   * Inside a group, the group `onChange` receives the option `value` instead.
   */
  readonly onCheckedChange?: (checked: boolean) => void
  readonly disabled?: boolean
  readonly className?: string
  readonly id?: string
  /** Native `name` for standalone radios; inherited from the group when nested. */
  readonly name?: string
  readonly 'aria-label'?: string
  readonly label?: ReactNode
  /** Optional supporting copy under the label (HTML `.check__txt small`). */
  readonly description?: ReactNode
  /** Renders a full-width padded row with label — for settings lists and drawers. */
  readonly row?: boolean
  /**
   * Compact hit target without visible text.
   * When omitted, bare is inferred when there is no `label` or `description`.
   */
  readonly bare?: boolean
}
