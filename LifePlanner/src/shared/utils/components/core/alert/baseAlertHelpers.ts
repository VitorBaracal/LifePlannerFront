import type { ReactNode } from 'react'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type {
  BaseAlertCanonicalTone,
  BaseAlertTone,
} from '@/shared/types/app/components/core/alert/BaseAlertTypes'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Pure tone, role, and class helpers for {@link BaseAlert}.
 */

const BASE_ALERT_TONE_CLASS: Record<BaseAlertCanonicalTone, string> = {
  success: 'base-alert--success',
  info: 'base-alert--info',
  warning: 'base-alert--warning',
  error: 'base-alert--error',
}

/**
 * Normalizes `danger` → `error` and defaults omitted tone to `info`.
 */
export function resolveBaseAlertTone(
  tone: BaseAlertTone | undefined,
): BaseAlertCanonicalTone {
  if (tone == null || tone === 'info') {
    return 'info'
  }

  if (tone === 'danger' || tone === 'error') {
    return 'error'
  }

  return tone
}

/**
 * Resolves live region role: assertive for error/danger, polite status otherwise.
 */
export function resolveBaseAlertRole(
  tone: BaseAlertTone | undefined,
): 'alert' | 'status' {
  const canonical = resolveBaseAlertTone(tone)

  if (canonical === 'error') {
    return 'alert'
  }

  return 'status'
}

/**
 * Resolves description body: `children` wins over `description`.
 */
export function resolveBaseAlertDescription(
  children: ReactNode | undefined,
  description: ReactNode | undefined,
): ReactNode | undefined {
  if (children != null) {
    return children
  }

  return description
}

export type ResolveBaseAlertClassNamesOptions = {
  readonly tone?: BaseAlertTone
  readonly hasIcon?: boolean
  readonly dismissible?: boolean
  readonly className?: string
}

/**
 * Builds the root class list for {@link BaseAlert}.
 */
export function resolveBaseAlertClassNames({
  tone,
  hasIcon = false,
  dismissible = false,
  className,
}: ResolveBaseAlertClassNamesOptions): string {
  const canonical = resolveBaseAlertTone(tone)

  return joinClassNames(
    'base-alert',
    BASE_ALERT_TONE_CLASS[canonical],
    hasIcon && 'base-alert--with-icon',
    dismissible && 'base-alert--dismissible',
    className,
  )
}

/**
 * Resolves the dismiss button `aria-label`.
 */
export function resolveBaseAlertDismissAriaLabel(
  dismissAriaLabel?: string,
): string {
  if (dismissAriaLabel != null && dismissAriaLabel !== '') {
    return dismissAriaLabel
  }

  return 'Dismiss alert'
}
