import type { ReactNode } from 'react'

/**
 * Created at: 03/11/2026
 * Author: Vitor Guimarães TI
 * Description: Pure helpers for {@link BaseSwitch} row-layout resolution.
 */

/**
 * Whether the control should render the switch-row shell (label left, track right).
 * Explicit `row` wins; otherwise row when `label` or `description` is set.
 */
export function resolveBaseSwitchIsRow(
  row: boolean | undefined,
  label: ReactNode | undefined,
  description: ReactNode | undefined,
): boolean {
  if (row === true) {
    return true
  }

  if (row === false) {
    return false
  }

  return label != null || description != null
}
