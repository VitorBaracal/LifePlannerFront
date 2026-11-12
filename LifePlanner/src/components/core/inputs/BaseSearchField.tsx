import { useState, type InputHTMLAttributes } from 'react'
import { Search, X } from 'lucide-react'
import {
  BaseTextField,
  type BaseTextFieldSize,
} from '@/components/core/inputs/BaseTextField'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import {
  createBaseSearchFieldClearChangeEvent,
  resolveBaseSearchFieldIconSize,
  resolveBaseSearchFieldShowClear,
} from '@/shared/utils/components/core/inputs/baseSearchFieldHelpers'

/**
 * Created at: 31/08/2026
 * Author: Vitor Guimarães TI
 * Description: Search input composed on {@link BaseTextField} with a leading icon and clear control.
 */

export type BaseSearchFieldSize = BaseTextFieldSize

export type BaseSearchFieldProps = {
  readonly size?: BaseSearchFieldSize
  readonly ariaLabel: string
  readonly value?: string
  readonly disabled?: boolean
  readonly hint?: string
  readonly error?: string
  readonly placeholder?: string
  readonly onChange?: InputHTMLAttributes<HTMLInputElement>['onChange']
  readonly onClear?: () => void
  readonly className?: string
}

export function BaseSearchField({
  size = 'md',
  ariaLabel,
  value,
  disabled = false,
  hint,
  error,
  placeholder,
  onChange,
  onClear,
  className,
}: BaseSearchFieldProps) {
  const isControlled = value !== undefined
  const [uncontrolledValue, setUncontrolledValue] = useState('')
  const resolvedValue = isControlled ? value : uncontrolledValue
  const showClear = resolveBaseSearchFieldShowClear(resolvedValue, disabled)
  const iconSize = resolveBaseSearchFieldIconSize(size)

  const handleChange: InputHTMLAttributes<HTMLInputElement>['onChange'] = (
    event,
  ) => {
    if (!isControlled) {
      setUncontrolledValue(event.target.value)
    }
    onChange?.(event)
  }

  const handleClear = () => {
    if (disabled) {
      return
    }

    onClear?.()

    if (!isControlled) {
      setUncontrolledValue('')
    }

    onChange?.(createBaseSearchFieldClearChangeEvent())
  }

  return (
    <BaseTextField
      variant="default"
      type="search"
      size={size}
      placeholder={placeholder}
      ariaLabel={ariaLabel}
      value={resolvedValue}
      disabled={disabled}
      hint={hint}
      error={error}
      onChange={handleChange}
      className={joinClassNames('base-search-field', className)}
      prefix={
        <Search
          className="base-search-field__icon"
          size={iconSize}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      }
      suffix={
        showClear ? (
          <button
            type="button"
            className="base-search-field__clear"
            aria-label="Clear search"
            disabled={disabled}
            onClick={handleClear}
          >
            <X size={iconSize - 2} strokeWidth={2} aria-hidden="true" />
          </button>
        ) : null
      }
    />
  )
}
