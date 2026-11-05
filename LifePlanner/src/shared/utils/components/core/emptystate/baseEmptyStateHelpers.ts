import type { ReactNode } from 'react'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type {
  BaseEmptyStateCanonicalTone,
  BaseEmptyStateTone,
} from '@/shared/types/app/components/core/emptystate/BaseEmptyStateTypes'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Pure tone, description, and class helpers for {@link BaseEmptyState}.
 */

const BASE_EMPTY_STATE_TONE_CLASS: Record<
  Exclude<BaseEmptyStateCanonicalTone, 'default'>,
  string
> = {
  neutral: 'base-empty-state--neutral',
  success: 'base-empty-state--success',
  warning: 'base-empty-state--warning',
  danger: 'base-empty-state--danger',
}

/**
 * Normalizes `error` → `danger` and defaults omitted tone to `default`.
 */
export function resolveBaseEmptyStateTone(
  tone: BaseEmptyStateTone | undefined,
): BaseEmptyStateCanonicalTone {
  if (tone == null || tone === 'default') {
    return 'default'
  }

  if (tone === 'error' || tone === 'danger') {
    return 'danger'
  }

  return tone
}

/**
 * Resolves description body: `children` wins over `description`.
 */
export function resolveBaseEmptyStateDescription(
  children: ReactNode | undefined,
  description: ReactNode | undefined,
): ReactNode | undefined {
  if (children != null) {
    return children
  }

  return description
}

export type ResolveBaseEmptyStateClassNamesOptions = {
  readonly tone?: BaseEmptyStateTone
  readonly hasIcon?: boolean
  readonly className?: string
}

/**
 * Builds the root class list for {@link BaseEmptyState}.
 */
export function resolveBaseEmptyStateClassNames({
  tone,
  hasIcon = false,
  className,
}: ResolveBaseEmptyStateClassNamesOptions): string {
  const canonical = resolveBaseEmptyStateTone(tone)
  const toneClass =
    canonical === 'default' ? undefined : BASE_EMPTY_STATE_TONE_CLASS[canonical]

  return joinClassNames(
    'base-empty-state',
    toneClass,
    hasIcon && 'base-empty-state--with-icon',
    className,
  )
}
