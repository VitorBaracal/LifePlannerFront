import type { BaseTextFieldSize } from '@/components/core/inputs/BaseTextField'

/**
 * Created at: 03/11/2026
 * Author: Vitor Guimarães TI
 * Description: Id and describedBy helpers for {@link BaseTextField} a11y wiring.
 */

const BASE_TEXT_FIELD_SIZE_CLASS: Record<BaseTextFieldSize, string> = {
  sm: 'base-text-field--sm',
  md: 'base-text-field--md',
  lg: 'base-text-field--lg',
}

/**
 * Builds the stable hint element id from a field `useId` base.
 */
export function buildBaseTextFieldHintId(fieldId: string): string {
  return `${fieldId}-hint`
}

/**
 * Builds the stable error element id from a field `useId` base.
 */
export function buildBaseTextFieldErrorId(fieldId: string): string {
  return `${fieldId}-error`
}

/**
 * Builds the stable character-count element id from a field `useId` base.
 */
export function buildBaseTextFieldCountId(fieldId: string): string {
  return `${fieldId}-count`
}

export type ResolveBaseTextFieldDescribedByOptions = {
  readonly errorId: string
  readonly hintId: string
  readonly countId: string
  readonly hasError: boolean
  readonly hasHint: boolean
  readonly hasCount: boolean
}

/**
 * Resolves `aria-describedby` for the input: error replaces hint; count may join either.
 */
export function resolveBaseTextFieldDescribedBy({
  errorId,
  hintId,
  countId,
  hasError,
  hasHint,
  hasCount,
}: ResolveBaseTextFieldDescribedByOptions): string | undefined {
  const ids: string[] = []

  if (hasError) {
    ids.push(errorId)
  } else if (hasHint) {
    ids.push(hintId)
  }

  if (hasCount) {
    ids.push(countId)
  }

  if (ids.length === 0) {
    return undefined
  }

  return ids.join(' ')
}

/**
 * Resolves the root size modifier class for {@link BaseTextField}.
 */
export function resolveBaseTextFieldSizeClass(size: BaseTextFieldSize): string {
  return BASE_TEXT_FIELD_SIZE_CLASS[size]
}

/**
 * Formats the optional character-count footer (`current/max`).
 */
export function formatBaseTextFieldCount(
  currentLength: number,
  maxLength: number,
): string {
  return `${currentLength}/${maxLength}`
}
