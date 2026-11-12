import type { MouseEvent } from 'react'
import { X } from 'lucide-react'
import {
  resolveBaseTagClassNames,
  resolveBaseTagRemoveAriaLabel,
  resolveBaseTagStyle,
} from '@/shared/utils/components/core/tag/baseTagHelpers'
import type { BaseTagProps } from '@/shared/types/app/components/core/tag/BaseTagTypes'

export type {
  BaseTagProps,
  BaseTagSize,
} from '@/shared/types/app/components/core/tag/BaseTagTypes'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Free-form user label primitive (LifePlanner.html `.tag`) with a
 * leading color dot and optional remove control. Distinct from {@link BaseBadge}
 * (semantic status) and {@link BaseFilterChip} (filter summary chips).
 */
export function BaseTag({
  size = 'md',
  color,
  removeAriaLabel,
  children,
  onRemove,
  style,
  className,
}: BaseTagProps) {
  const removable = onRemove != null

  function handleRemoveClick(event: MouseEvent<HTMLButtonElement>) {
    event.stopPropagation()

    if (!onRemove) {
      return
    }

    onRemove()
  }

  return (
    <span
      className={resolveBaseTagClassNames({
        size,
        removable,
        className,
      })}
      style={resolveBaseTagStyle({ color, style })}
    >
      <span className="base-tag__dot" aria-hidden="true" />

      {children != null && children !== '' ? (
        <span className="base-tag__label">{children}</span>
      ) : null}

      {removable ? (
        <button
          type="button"
          className="base-tag__remove"
          aria-label={resolveBaseTagRemoveAriaLabel({
            children,
            removeAriaLabel,
          })}
          onClick={handleRemoveClick}
        >
          <X
            className="base-tag__remove-icon"
            size={12}
            strokeWidth={2}
            aria-hidden="true"
          />
        </button>
      ) : null}
    </span>
  )
}
