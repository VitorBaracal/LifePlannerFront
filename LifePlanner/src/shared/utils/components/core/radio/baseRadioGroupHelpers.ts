import type { ReactNode } from 'react'

/**
 * Created at: 03/11/2026
 * Author: Vitor Guimarães TI
 * Description: Pure helpers for {@link BaseRadioGroup} root kind and name resolution.
 */

/**
 * Whether the group should render as `fieldset` + `legend` (HTML `.fieldset`).
 */
export function resolveBaseRadioGroupUsesFieldset(legend: ReactNode | undefined): boolean {
  return legend != null
}

/**
 * Resolves the shared native `name` for nested radios.
 * Explicit `name` wins; otherwise the generated id is used.
 */
export function resolveBaseRadioGroupName(
  name: string | undefined,
  generatedName: string,
): string {
  return name ?? generatedName
}
