import { useEffect, useRef } from 'react'
import { Check, Minus } from 'lucide-react'
import { joinClassNames } from '@/shared/utils/components/core/joinClassNames'
import type { BaseCheckboxProps } from '@/shared/types/app/components/core/checkbox/BaseCheckboxTypes'

/**
 * Created at: 10/09/2026
 * Author: Vitor Guimarães TI
 * Description: Accessible checkbox control with optional row layout for settings lists and table selection.
 */
export function BaseCheckbox({
  checked,
  onCheckedChange,
  disabled = false,
  indeterminate = false,
  className,
  id,
  'aria-label': ariaLabel,
  label,
  row = false,
}: BaseCheckboxProps) {
  const inputRef = useRef<HTMLInputElement>(null)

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
        aria-label={label == null ? ariaLabel : undefined}
        onChange={(event) => onCheckedChange(event.target.checked)}
      />
      <span className="base-checkbox__control" aria-hidden="true">
        {indeterminate ? (
          <Minus size={14} strokeWidth={2.5} />
        ) : checked ? (
          <Check size={14} strokeWidth={2.5} />
        ) : null}
      </span>
      {label != null ? <span className="base-checkbox__label">{label}</span> : null}
    </label>
  )
}
