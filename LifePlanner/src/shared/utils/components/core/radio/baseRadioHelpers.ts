import type { ReactNode } from 'react'

/**
 * Created at: 03/11/2026
 * Author: Vitor Guimarães TI
 * Description: Pure helpers for {@link BaseRadio} layout and checked-state resolution.
 */

/**
 * Whether the control should use the compact bare layout (no visible text).
 * Explicit `bare` wins; otherwise bare when neither label nor description is set.
 */
export function resolveBaseRadioIsBare(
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

/**
 * Resolves whether this radio is selected.
 * Group `value` wins when the radio is nested; otherwise uses the standalone `checked` prop.
 */
export function resolveBaseRadioIsChecked(
  radioValue: string,
  checked: boolean | undefined,
  groupValue: string | undefined,
): boolean {
  if (groupValue !== undefined) {
    return groupValue === radioValue
  }

  return checked === true
}

/**
 * Resolves the native `name` attribute (explicit prop, then group name).
 */
export function resolveBaseRadioName(
  name: string | undefined,
  groupName: string | undefined,
): string | undefined {
  return name ?? groupName
}

/**
 * Merges item-level and group-level disabled flags.
 */
export function resolveBaseRadioIsDisabled(
  disabled: boolean | undefined,
  groupDisabled: boolean | undefined,
): boolean {
  return disabled === true || groupDisabled === true
}
