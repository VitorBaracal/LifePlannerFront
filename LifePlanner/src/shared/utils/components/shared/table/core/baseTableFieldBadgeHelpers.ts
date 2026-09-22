import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 21/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Shared badge class names and labels for status and priority table fields.
 */

/**
 * Normalizes API enum-like values into a CSS modifier token.
 */
export function normalizeBaseTableFieldToken(value: unknown): string {
  if (value == null || value === '') {
    return ''
  }

  return String(value).trim().toLowerCase().replace(/_/g, '-')
}

/**
 * Formats a discrete field value for display in badges and group headers.
 */
export function formatBaseTableFieldLabel(value: unknown): string {
  if (value == null || value === '') {
    return 'Empty'
  }

  return String(value)
    .trim()
    .toLowerCase()
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (character) => character.toUpperCase())
}

/**
 * Resolves status badge class names for table cells and group headers.
 */
export function getBaseTableStatusBadgeClassName(value: unknown): string {
  const token = normalizeBaseTableFieldToken(value)

  return joinClassNames(
    'base-table-badge--status',
    token && `base-table-badge--status-${token}`,
  )
}

/**
 * Resolves priority badge class names for table cells and group headers.
 */
export function getBaseTablePriorityBadgeClassName(value: unknown): string {
  const token = normalizeBaseTableFieldToken(value)

  return joinClassNames(
    'base-table-badge--priority',
    token && `base-table-badge--priority-${token}`,
  )
}
