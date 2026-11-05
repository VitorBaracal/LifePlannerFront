import type { CSSProperties, ReactNode } from 'react'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { BaseTagSize } from '@/shared/types/app/components/core/tag/BaseTagTypes'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Pure class, style, and a11y helpers for {@link BaseTag}.
 */

export type ResolveBaseTagClassNamesOptions = {
  readonly size?: BaseTagSize
  readonly removable?: boolean
  readonly className?: string
}

/**
 * Builds the root class list for {@link BaseTag}.
 */
export function resolveBaseTagClassNames({
  size = 'md',
  removable = false,
  className,
}: ResolveBaseTagClassNamesOptions): string {
  return joinClassNames(
    'base-tag',
    `base-tag--${size}`,
    removable && 'base-tag--removable',
    className,
  )
}

export type ResolveBaseTagStyleOptions = {
  readonly color?: string
  readonly style?: CSSProperties
}

/**
 * Merges the tag color into `--base-tag-color` (LifePlanner.html `--tag-c`)
 * with any caller-provided inline styles.
 */
export function resolveBaseTagStyle({
  color,
  style,
}: ResolveBaseTagStyleOptions): CSSProperties | undefined {
  const trimmedColor = color?.trim()
  const hasColor = trimmedColor != null && trimmedColor !== ''

  if (!hasColor && style == null) {
    return undefined
  }

  if (!hasColor) {
    return style
  }

  return {
    ...style,
    '--base-tag-color': trimmedColor,
  } as CSSProperties
}

export type ResolveBaseTagRemoveAriaLabelOptions = {
  readonly children?: ReactNode
  readonly removeAriaLabel?: string
}

/**
 * Resolves the remove button `aria-label` for a tag.
 */
export function resolveBaseTagRemoveAriaLabel({
  children,
  removeAriaLabel,
}: ResolveBaseTagRemoveAriaLabelOptions): string {
  if (removeAriaLabel != null && removeAriaLabel !== '') {
    return removeAriaLabel
  }

  if (typeof children === 'string') {
    const trimmed = children.trim()

    if (trimmed) {
      return `Remove tag ${trimmed}`
    }
  }

  if (typeof children === 'number') {
    return `Remove tag ${children}`
  }

  return 'Remove tag'
}
