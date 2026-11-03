import type { BaseSelectSize } from '@/shared/types/app/components/core/inputs/BaseSelectTypes'

/**
 * Created at: 03/11/2026
 * Author: Vitor Guimarães TI
 * Description: Id, describedBy, size, and disabled helpers for {@link BaseSelect} a11y wiring.
 */

const BASE_SELECT_SIZE_CLASS: Record<BaseSelectSize, string> = {
  sm: 'base-select--sm',
  md: 'base-select--md',
  lg: 'base-select--lg',
}

/**
 * Builds the stable hint element id from a field `useId` base.
 */
export function buildBaseSelectHintId(fieldId: string): string {
  return `${fieldId}-hint`
}

/**
 * Builds the stable error element id from a field `useId` base.
 */
export function buildBaseSelectErrorId(fieldId: string): string {
  return `${fieldId}-error`
}

export type ResolveBaseSelectDescribedByOptions = {
  readonly errorId: string
  readonly hintId: string
  readonly hasError: boolean
  readonly hasHint: boolean
}

/**
 * Resolves `aria-describedby` for the select: error replaces hint.
 */
export function resolveBaseSelectDescribedBy({
  errorId,
  hintId,
  hasError,
  hasHint,
}: ResolveBaseSelectDescribedByOptions): string | undefined {
  if (hasError) {
    return errorId
  }

  if (hasHint) {
    return hintId
  }

  return undefined
}

/**
 * Resolves the root size modifier class for {@link BaseSelect}.
 */
export function resolveBaseSelectSizeClass(size: BaseSelectSize): string {
  return BASE_SELECT_SIZE_CLASS[size]
}

/**
 * Whether the native select should be non-interactive (`disabled` or `readOnly`).
 */
export function resolveBaseSelectIsInteractiveDisabled(
  disabled: boolean,
  readOnly: boolean,
): boolean {
  return disabled || readOnly
}
