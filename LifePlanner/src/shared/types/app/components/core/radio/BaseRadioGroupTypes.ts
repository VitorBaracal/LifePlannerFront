import type { ReactNode } from 'react'

/**
 * Created at: 03/11/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseRadioGroup} mutually exclusive choice group.
 */

export type BaseRadioGroupProps = {
  /** Currently selected option value (controlled). */
  readonly value: string
  /** Fires with the newly selected option value. */
  readonly onChange: (value: string) => void
  /**
   * Shared native `name` for nested {@link BaseRadio} inputs.
   * When omitted, a stable generated name is used.
   */
  readonly name?: string
  /**
   * When set, renders a `fieldset` with this `legend` (HTML `.fieldset`).
   * Prefer this for labeled form groups (2–6 visible options).
   */
  readonly legend?: ReactNode
  /**
   * Accessible name when `legend` is omitted (root uses `role="radiogroup"`).
   * Provide either `legend` or `aria-label`.
   */
  readonly 'aria-label'?: string
  /** Disables every nested radio. */
  readonly disabled?: boolean
  readonly className?: string
  /** Nested {@link BaseRadio} options (typically 2–6). */
  readonly children: ReactNode
}

/**
 * Context value coordinating controlled selection for nested {@link BaseRadio} items.
 */
export type BaseRadioGroupContextValue = {
  readonly name: string
  readonly value: string
  readonly disabled: boolean
  readonly onChange: (value: string) => void
}
