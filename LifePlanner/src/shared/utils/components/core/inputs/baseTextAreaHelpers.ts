import type { BaseTextAreaSize } from '@/shared/types/app/components/core/inputs/BaseTextAreaTypes'

/**
 * Created at: 03/11/2026
 * Author: Vitor Guimarães TI
 * Description: Id, describedBy, size, and count helpers for {@link BaseTextArea} a11y wiring.
 */

const BASE_TEXT_AREA_SIZE_CLASS: Record<BaseTextAreaSize, string> = {
  sm: 'base-text-area--sm',
  md: 'base-text-area--md',
  lg: 'base-text-area--lg',
}

/** Ratio at which the character count enters the near-limit (`is-over`) state. */
const BASE_TEXT_AREA_COUNT_NEAR_LIMIT_RATIO = 0.9

/**
 * Builds the stable hint element id from a field `useId` base.
 */
export function buildBaseTextAreaHintId(fieldId: string): string {
  return `${fieldId}-hint`
}

/**
 * Builds the stable error element id from a field `useId` base.
 */
export function buildBaseTextAreaErrorId(fieldId: string): string {
  return `${fieldId}-error`
}

/**
 * Builds the stable character-count element id from a field `useId` base.
 */
export function buildBaseTextAreaCountId(fieldId: string): string {
  return `${fieldId}-count`
}

export type ResolveBaseTextAreaDescribedByOptions = {
  readonly errorId: string
  readonly hintId: string
  readonly countId: string
  readonly hasError: boolean
  readonly hasHint: boolean
  readonly hasCount: boolean
}

/**
 * Resolves `aria-describedby` for the textarea: error replaces hint; count may join either.
 */
export function resolveBaseTextAreaDescribedBy({
  errorId,
  hintId,
  countId,
  hasError,
  hasHint,
  hasCount,
}: ResolveBaseTextAreaDescribedByOptions): string | undefined {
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
 * Resolves the root size modifier class for {@link BaseTextArea}.
 */
export function resolveBaseTextAreaSizeClass(size: BaseTextAreaSize): string {
  return BASE_TEXT_AREA_SIZE_CLASS[size]
}

/**
 * Formats the optional character-count footer (`current/max`).
 */
export function formatBaseTextAreaCount(
  currentLength: number,
  maxLength: number,
): string {
  return `${currentLength}/${maxLength}`
}

/**
 * Whether the count should use the near-limit (`is-over`) style (`current > max * 0.9`).
 */
export function resolveBaseTextAreaCountIsNearLimit(
  currentLength: number,
  maxLength: number,
): boolean {
  return currentLength > maxLength * BASE_TEXT_AREA_COUNT_NEAR_LIMIT_RATIO
}
