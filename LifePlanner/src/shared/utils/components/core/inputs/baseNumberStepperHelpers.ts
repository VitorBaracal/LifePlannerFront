import type { BaseNumberStepperSize } from '@/shared/types/app/components/core/inputs/BaseNumberStepperTypes'

/**
 * Created at: 04/11/2026
 * Author: Vitor Guimarães TI
 * Description: Parse, clamp, step, and a11y helpers for {@link BaseNumberStepper}.
 */

const BASE_NUMBER_STEPPER_SIZE_CLASS: Record<BaseNumberStepperSize, string> = {
  sm: 'base-number-stepper--sm',
  md: 'base-number-stepper--md',
  lg: 'base-number-stepper--lg',
}

/**
 * Builds the stable hint element id from a field `useId` base.
 */
export function buildBaseNumberStepperHintId(fieldId: string): string {
  return `${fieldId}-hint`
}

/**
 * Builds the stable error element id from a field `useId` base.
 */
export function buildBaseNumberStepperErrorId(fieldId: string): string {
  return `${fieldId}-error`
}

export type ResolveBaseNumberStepperDescribedByOptions = {
  readonly errorId: string
  readonly hintId: string
  readonly hasError: boolean
  readonly hasHint: boolean
}

/**
 * Resolves `aria-describedby` for the input: error replaces hint.
 */
export function resolveBaseNumberStepperDescribedBy({
  errorId,
  hintId,
  hasError,
  hasHint,
}: ResolveBaseNumberStepperDescribedByOptions): string | undefined {
  if (hasError) {
    return errorId
  }

  if (hasHint) {
    return hintId
  }

  return undefined
}

/**
 * Resolves the root size modifier class for {@link BaseNumberStepper}.
 */
export function resolveBaseNumberStepperSizeClass(
  size: BaseNumberStepperSize,
): string {
  return BASE_NUMBER_STEPPER_SIZE_CLASS[size]
}

/**
 * Formats the controlled value for the text input (`null` → empty string).
 */
export function formatBaseNumberStepperValue(value: number | null): string {
  if (value == null) {
    return ''
  }

  return String(value)
}

/**
 * Parses a typed draft into a finite number, or `null` when empty/invalid.
 */
export function parseBaseNumberStepperDraft(draft: string): number | null {
  const trimmed = draft.trim()

  if (trimmed === '' || trimmed === '-' || trimmed === '+' || trimmed === '.') {
    return null
  }

  const parsed = Number(trimmed)

  if (!Number.isFinite(parsed)) {
    return null
  }

  return parsed
}

/**
 * Clamps a finite number to optional `min` / `max` bounds.
 */
export function clampBaseNumberStepperValue(
  value: number,
  min?: number,
  max?: number,
): number {
  let next = value

  if (min != null && next < min) {
    next = min
  }

  if (max != null && next > max) {
    next = max
  }

  return next
}

/**
 * Resolves the base used when stepping from an empty (`null`) value.
 */
export function resolveBaseNumberStepperStepBase(
  value: number | null,
  min?: number,
): number {
  if (value != null) {
    return value
  }

  if (min != null) {
    return min
  }

  return 0
}

/**
 * Steps the current value by `direction * step` and clamps to bounds.
 */
export function stepBaseNumberStepperValue(
  value: number | null,
  direction: 1 | -1,
  step: number,
  min?: number,
  max?: number,
): number {
  const safeStep = Number.isFinite(step) && step !== 0 ? Math.abs(step) : 1
  const base = resolveBaseNumberStepperStepBase(value, min)

  return clampBaseNumberStepperValue(base + direction * safeStep, min, max)
}

/**
 * Commits a typed draft on blur: parse → fallback → clamp.
 * Empty/invalid drafts fall back to `min` when set, otherwise `0`.
 */
export function commitBaseNumberStepperDraft(
  draft: string,
  min?: number,
  max?: number,
): number {
  const parsed = parseBaseNumberStepperDraft(draft)
  const fallback = min != null ? min : 0
  const next = parsed ?? fallback

  return clampBaseNumberStepperValue(next, min, max)
}

/**
 * Whether a draft string is still being typed (incomplete sign/decimal) and
 * should not be rejected mid-edit.
 */
export function resolveBaseNumberStepperDraftIsPartial(draft: string): boolean {
  const trimmed = draft.trim()

  return (
    trimmed === '' ||
    trimmed === '-' ||
    trimmed === '+' ||
    trimmed === '.' ||
    trimmed === '-.' ||
    trimmed === '+.'
  )
}

/**
 * Whether the draft may be kept while typing (partial or a finite number).
 */
export function resolveBaseNumberStepperDraftIsAllowed(draft: string): boolean {
  if (resolveBaseNumberStepperDraftIsPartial(draft)) {
    return true
  }

  return parseBaseNumberStepperDraft(draft) != null
}
