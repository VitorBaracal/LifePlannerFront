import type { CSSProperties } from 'react'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { BaseSkeletonVariant } from '@/shared/types/app/components/core/skeleton/BaseSkeletonTypes'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Pure length, class, style, and a11y helpers for {@link BaseSkeleton}.
 */

const BASE_SKELETON_VARIANT_CLASS: Record<BaseSkeletonVariant, string> = {
  text: 'base-skeleton--text',
  circular: 'base-skeleton--circular',
  rectangular: 'base-skeleton--rectangular',
}

/**
 * Normalizes omitted variant to `rectangular`.
 */
export function resolveBaseSkeletonVariant(
  variant: BaseSkeletonVariant | undefined,
): BaseSkeletonVariant {
  return variant ?? 'rectangular'
}

/**
 * Converts a length prop to a CSS length string. Numbers become `${n}px`.
 */
export function toCssLength(
  value: string | number | undefined,
): string | undefined {
  if (value == null) {
    return undefined
  }

  if (typeof value === 'number') {
    return Number.isFinite(value) ? `${value}px` : undefined
  }

  const trimmed = value.trim()
  return trimmed === '' ? undefined : trimmed
}

export type ResolveBaseSkeletonClassNamesOptions = {
  readonly variant?: BaseSkeletonVariant
  readonly className?: string
}

/**
 * Builds the root class list for {@link BaseSkeleton}.
 */
export function resolveBaseSkeletonClassNames({
  variant,
  className,
}: ResolveBaseSkeletonClassNamesOptions): string {
  const canonical = resolveBaseSkeletonVariant(variant)

  return joinClassNames(
    'base-skeleton',
    BASE_SKELETON_VARIANT_CLASS[canonical],
    className,
  )
}

export type ResolveBaseSkeletonStyleOptions = {
  readonly width?: string | number
  readonly height?: string | number
  readonly borderRadius?: string | number
  readonly variant?: BaseSkeletonVariant
}

/**
 * Builds inline size / radius styles. For `circular`, a single axis mirrors
 * onto the other so the disc stays square.
 */
export function resolveBaseSkeletonStyle({
  width,
  height,
  borderRadius,
  variant,
}: ResolveBaseSkeletonStyleOptions): CSSProperties | undefined {
  const canonical = resolveBaseSkeletonVariant(variant)
  let resolvedWidth = toCssLength(width)
  let resolvedHeight = toCssLength(height)
  const resolvedRadius = toCssLength(borderRadius)

  if (canonical === 'circular') {
    if (resolvedWidth != null && resolvedHeight == null) {
      resolvedHeight = resolvedWidth
    } else if (resolvedHeight != null && resolvedWidth == null) {
      resolvedWidth = resolvedHeight
    }
  }

  if (
    resolvedWidth == null &&
    resolvedHeight == null &&
    resolvedRadius == null
  ) {
    return undefined
  }

  return {
    ...(resolvedWidth != null ? { width: resolvedWidth } : null),
    ...(resolvedHeight != null ? { height: resolvedHeight } : null),
    ...(resolvedRadius != null ? { borderRadius: resolvedRadius } : null),
  }
}

export type ResolveBaseSkeletonAriaOptions = {
  readonly ariaLabel?: string
}

export type BaseSkeletonAriaProps = {
  readonly 'aria-hidden'?: true
  readonly role?: 'status'
  readonly 'aria-label'?: string
}

/**
 * Decorative (`aria-hidden`) by default; `ariaLabel` promotes to `role="status"`.
 */
export function resolveBaseSkeletonAria({
  ariaLabel,
}: ResolveBaseSkeletonAriaOptions): BaseSkeletonAriaProps {
  const trimmed = ariaLabel?.trim()

  if (trimmed) {
    return {
      role: 'status',
      'aria-label': trimmed,
    }
  }

  return {
    'aria-hidden': true,
  }
}
