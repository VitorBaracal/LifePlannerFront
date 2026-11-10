import type { MouseEvent } from 'react'
import { X } from 'lucide-react'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import {
  resolveBaseFilterChipDetail,
  resolveBaseFilterChipRemoveAriaLabel,
} from '@/shared/utils/components/core/choicechips/baseFilterChipHelpers'
import type { BaseFilterChipProps } from '@/shared/types/app/components/core/choicechips/BaseFilterChipTypes'

export type { BaseFilterChipProps } from '@/shared/types/app/components/core/choicechips/BaseFilterChipTypes'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Removable filter summary chip (LifePlanner.html `.chip`) with optional bold value and × control.
 */
export function BaseFilterChip({
  removeAriaLabel,
  value,
  disabled = false,
  children,
  label,
  detail,
  onRemove,
  className,
}: BaseFilterChipProps) {
  const resolvedDetail = resolveBaseFilterChipDetail(value, detail)
  const resolvedRemoveAriaLabel = resolveBaseFilterChipRemoveAriaLabel({
    label,
    removeAriaLabel,
  })

  function handleRemoveClick(event: MouseEvent<HTMLButtonElement>) {
    event.stopPropagation()

    if (disabled || !onRemove) {
      return
    }

    onRemove()
  }

  return (
    <span
      className={joinClassNames(
        'base-filter-chip',
        disabled && 'base-filter-chip--disabled',
        className,
      )}
    >
      <span className="base-filter-chip__text">
        {children != null ? (
          children
        ) : (
          <>
            {label}
            {resolvedDetail != null ? (
              <>
                {label ? ': ' : null}
                <b className="base-filter-chip__value">{resolvedDetail}</b>
              </>
            ) : null}
          </>
        )}
      </span>

      {onRemove ? (
        <button
          type="button"
          className="base-filter-chip__remove"
          aria-label={resolvedRemoveAriaLabel}
          disabled={disabled}
          onClick={handleRemoveClick}
        >
          <X
            className="base-filter-chip__remove-icon"
            size={14}
            strokeWidth={2}
            aria-hidden="true"
          />
        </button>
      ) : null}
    </span>
  )
}
