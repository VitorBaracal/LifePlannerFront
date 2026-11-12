import { useEffect, useId, useRef } from 'react'
import { Check, Minus } from 'lucide-react'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import {
  resolveBaseCheckboxAriaChecked,
  resolveBaseCheckboxIsBare,
} from '@/shared/utils/components/core/checkbox/baseCheckboxHelpers'
import type { BaseCheckboxProps } from '@/shared/types/app/components/core/checkbox/BaseCheckboxTypes'

/**
 * Created at: 10/09/2026
 * Author: Vitor Guimarães TI
 * Description: Accessible checkbox with label, optional description, indeterminate, and row/bare layouts.
 */
export function BaseCheckbox({
  row = false,
  bare,
  id,
  'aria-label': ariaLabel,
  checked,
  disabled = false,
  indeterminate = false,
  label,
  description,
  onCheckedChange,
  className,
}: BaseCheckboxProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const descriptionId = useId()
  const isBare = resolveBaseCheckboxIsBare(bare, label, description)
  const ariaChecked = resolveBaseCheckboxAriaChecked(checked, indeterminate)
  const hasText = label != null || description != null

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate
    }
  }, [checked, indeterminate])

  return (
    <label
      className={joinClassNames(
        'base-checkbox',
        row && 'base-checkbox--row',
        isBare && 'base-checkbox--bare',
        checked && 'base-checkbox--checked',
        indeterminate && 'base-checkbox--indeterminate',
        disabled && 'base-checkbox--disabled',
        className,
      )}
    >
      <input
        ref={inputRef}
        id={id}
        type="checkbox"
        className="base-checkbox__input"
        checked={checked}
        disabled={disabled}
        aria-checked={ariaChecked}
        aria-label={label == null ? ariaLabel : undefined}
        aria-describedby={description != null ? descriptionId : undefined}
        onChange={(event) => onCheckedChange(event.target.checked)}
      />
      <span className="base-checkbox__control" aria-hidden="true">
        {indeterminate ? (
          <Minus size={12} strokeWidth={3.2} />
        ) : checked ? (
          <Check size={12} strokeWidth={3.2} />
        ) : null}
      </span>
      {hasText ? (
        <span className="base-checkbox__text">
          {label != null ? (
            <span className="base-checkbox__label">{label}</span>
          ) : null}
          {description != null ? (
            <small id={descriptionId} className="base-checkbox__description">
              {description}
            </small>
          ) : null}
        </span>
      ) : null}
    </label>
  )
}
