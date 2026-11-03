import type { ReactNode } from 'react'

/**
 * Created at: 03/11/2026
 * Author: Vitor Guimarães TI
 * Description: Pure helpers for {@link BaseCheckbox} aria state and bare-layout resolution.
 */

/**
 * Resolves the ARIA checked value, including the mixed (indeterminate) state.
 */
export function resolveBaseCheckboxAriaChecked(
  checked: boolean,
  indeterminate: boolean,
): 'true' | 'false' | 'mixed' {
  if (indeterminate) {
    return 'mixed'
  }

  return checked ? 'true' : 'false'
}

/**
 * Whether the control should use the compact bare layout (no visible text).
 * Explicit `bare` wins; otherwise bare when neither label nor description is set.
 */
export function resolveBaseCheckboxIsBare(
  bare: boolean | undefined,
  label: ReactNode | undefined,
  description: ReactNode | undefined,
): boolean {
  if (bare === true) {
    return true
  }

  if (bare === false) {
    return false
  }

  return label == null && description == null
}
