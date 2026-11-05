import type { CSSProperties, ReactNode } from 'react'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type {
  BaseProgressCanonicalTone,
  BaseProgressSize,
  BaseProgressTone,
} from '@/shared/types/app/components/core/progress/BaseProgressTypes'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Pure tone, percent, class, style, and a11y helpers for
 * {@link BaseProgress}.
 */

const DEFAULT_MAX = 100

const BASE_PROGRESS_TONE_CLASS: Record<BaseProgressCanonicalTone, string> = {
  primary: 'base-progress--primary',
  success: 'base-progress--success',
  warning: 'base-progress--warning',
  danger: 'base-progress--danger',
}

/**
 * Normalizes `default` → `primary` and defaults omitted tone to `primary`.
 */
export function resolveBaseProgressTone(
  tone: BaseProgressTone | undefined,
): BaseProgressCanonicalTone {
  if (tone == null || tone === 'default' || tone === 'primary') {
    return 'primary'
  }

  return tone
}

/**
 * True when `indeterminate` is set, or when `value` is omitted / non-finite.
 */
export function resolveBaseProgressIsIndeterminate(
  value: number | undefined,
  indeterminate: boolean | undefined,
): boolean {
  if (indeterminate === true) {
    return true
  }

  return value == null || !Number.isFinite(value)
}

/**
 * Resolves a positive finite `max`, falling back to `100`.
 */
export function resolveBaseProgressMax(max: number | undefined): number {
  if (max == null || !Number.isFinite(max) || max <= 0) {
    return DEFAULT_MAX
  }

  return max
}

/**
 * Maps `value` / `max` to a 0–100 fill percentage (clamped).
 * Returns `undefined` for indeterminate callers.
 */
export function resolveBaseProgressPercent(
  value: number | undefined,
  max: number | undefined,
  indeterminate: boolean | undefined,
): number | undefined {
  if (resolveBaseProgressIsIndeterminate(value, indeterminate)) {
    return undefined
  }

  const resolvedMax = resolveBaseProgressMax(max)
  const ratio = (value as number) / resolvedMax

  if (!Number.isFinite(ratio)) {
    return 0
  }

  return Math.min(100, Math.max(0, ratio * 100))
}

export type ResolveBaseProgressClassNamesOptions = {
  readonly tone?: BaseProgressTone
  readonly size?: BaseProgressSize
  readonly indeterminate?: boolean
  readonly value?: number
  readonly className?: string
}

/**
 * Builds the track class list for {@link BaseProgress}.
 */
export function resolveBaseProgressClassNames({
  tone,
  size = 'md',
  indeterminate,
  value,
  className,
}: ResolveBaseProgressClassNamesOptions): string {
  const canonical = resolveBaseProgressTone(tone)
  const isIndeterminate = resolveBaseProgressIsIndeterminate(
    value,
    indeterminate,
  )

  return joinClassNames(
    'base-progress',
    BASE_PROGRESS_TONE_CLASS[canonical],
    `base-progress--${size}`,
    isIndeterminate && 'base-progress--indeterminate',
    className,
  )
}

export type ResolveBaseProgressFillStyleOptions = {
  readonly value?: number
  readonly max?: number
  readonly indeterminate?: boolean
}

/**
 * Inline width for the determinate fill. Indeterminate width is CSS-driven.
 */
export function resolveBaseProgressFillStyle({
  value,
  max,
  indeterminate,
}: ResolveBaseProgressFillStyleOptions): CSSProperties | undefined {
  const percent = resolveBaseProgressPercent(value, max, indeterminate)

  if (percent == null) {
    return undefined
  }

  return {
    width: `${percent}%`,
  }
}

export type ResolveBaseProgressAriaOptions = {
  readonly value?: number
  readonly max?: number
  readonly indeterminate?: boolean
  readonly label?: ReactNode
  readonly ariaLabel?: string
}

export type BaseProgressAriaProps = {
  readonly role: 'progressbar'
  readonly 'aria-valuemin'?: number
  readonly 'aria-valuemax'?: number
  readonly 'aria-valuenow'?: number
  readonly 'aria-busy'?: true
  readonly 'aria-label'?: string
}

/**
 * Resolves a string accessible name from `ariaLabel` or a string `label`.
 */
export function resolveBaseProgressAriaLabel(
  ariaLabel: string | undefined,
  label: ReactNode | undefined,
): string | undefined {
  const fromProp = ariaLabel?.trim()
  if (fromProp) {
    return fromProp
  }

  if (typeof label === 'string') {
    const trimmed = label.trim()
    return trimmed === '' ? undefined : trimmed
  }

  return undefined
}

/**
 * Builds progressbar ARIA attrs: valuemin/max/now when determinate;
 * `aria-busy` when indeterminate.
 */
export function resolveBaseProgressAria({
  value,
  max,
  indeterminate,
  label,
  ariaLabel,
}: ResolveBaseProgressAriaOptions): BaseProgressAriaProps {
  const name = resolveBaseProgressAriaLabel(ariaLabel, label)
  const isIndeterminate = resolveBaseProgressIsIndeterminate(
    value,
    indeterminate,
  )

  if (isIndeterminate) {
    return {
      role: 'progressbar',
      'aria-busy': true,
      ...(name != null ? { 'aria-label': name } : null),
    }
  }

  const resolvedMax = resolveBaseProgressMax(max)
  const now = value as number

  return {
    role: 'progressbar',
    'aria-valuemin': 0,
    'aria-valuemax': resolvedMax,
    'aria-valuenow': now,
    ...(name != null ? { 'aria-label': name } : null),
  }
}

/**
 * True when the header row (label and/or valueLabel) should render.
 */
export function resolveBaseProgressHasHeader(
  label: ReactNode | undefined,
  valueLabel: ReactNode | undefined,
): boolean {
  const hasLabel = label != null && label !== ''
  const hasValueLabel = valueLabel != null && valueLabel !== ''
  return hasLabel || hasValueLabel
}
