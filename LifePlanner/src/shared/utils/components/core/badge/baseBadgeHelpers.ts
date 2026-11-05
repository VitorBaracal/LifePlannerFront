import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type {
  BaseBadgeCanonicalVariant,
  BaseBadgeSize,
  BaseBadgeVariant,
} from '@/shared/types/app/components/core/badge/BaseBadgeTypes'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Pure variant and class helpers for {@link BaseBadge}.
 */

const BASE_BADGE_VARIANT_CLASS: Record<BaseBadgeCanonicalVariant, string> = {
  neutral: 'base-badge--neutral',
  primary: 'base-badge--primary',
  success: 'base-badge--success',
  warning: 'base-badge--warning',
  danger: 'base-badge--danger',
  info: 'base-badge--info',
  outline: 'base-badge--outline',
}

/**
 * Normalizes `error` → `danger` and defaults omitted variant to `neutral`.
 */
export function resolveBaseBadgeVariant(
  variant: BaseBadgeVariant | undefined,
): BaseBadgeCanonicalVariant {
  if (variant == null || variant === 'neutral') {
    return 'neutral'
  }

  if (variant === 'error' || variant === 'danger') {
    return 'danger'
  }

  return variant
}

export type ResolveBaseBadgeClassNamesOptions = {
  readonly variant?: BaseBadgeVariant
  readonly size?: BaseBadgeSize
  readonly count?: boolean
  readonly dot?: boolean
  readonly className?: string
}

/**
 * Builds the root class list for {@link BaseBadge}.
 */
export function resolveBaseBadgeClassNames({
  variant,
  size = 'md',
  count = false,
  dot = false,
  className,
}: ResolveBaseBadgeClassNamesOptions): string {
  const canonical = resolveBaseBadgeVariant(variant)

  return joinClassNames(
    'base-badge',
    BASE_BADGE_VARIANT_CLASS[canonical],
    !dot && `base-badge--${size}`,
    count && 'base-badge--count',
    dot && 'base-badge--dot',
    className,
  )
}
