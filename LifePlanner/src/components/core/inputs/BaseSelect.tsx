import { useId, type ChangeEvent } from 'react'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import {
  buildBaseSelectErrorId,
  buildBaseSelectHintId,
  resolveBaseSelectDescribedBy,
  resolveBaseSelectIsInteractiveDisabled,
  resolveBaseSelectSizeClass,
} from '@/shared/utils/components/core/inputs/baseSelectHelpers'
import type { BaseSelectProps } from '@/shared/types/app/components/core/inputs/BaseSelectTypes'

export type {
  BaseSelectOption,
  BaseSelectProps,
  BaseSelectSize,
} from '@/shared/types/app/components/core/inputs/BaseSelectTypes'

/**
 * Created at: 03/11/2026
 * Author: Vitor Guimarães TI
 * Description: Native select for short option lists (≤~10), with field chrome matching {@link BaseTextField}.
 */

function BaseSelectErrorIcon() {
  return (
    <svg
      className="base-select__error-icon"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
      <path
        d="M12 8v5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="12" cy="16.5" r="1.25" fill="currentColor" />
    </svg>
  )
}

/**
 * Native `<select>` field for simple form options. Prefer {@link BaseDropdown} for searchable/combobox UX.
 */
export function BaseSelect({
  label,
  ariaLabel,
  className,
  name,
  value,
  options,
  placeholder,
  required = false,
  disabled = false,
  readOnly = false,
  size = 'md',
  hint,
  error,
  onChange,
}: BaseSelectProps) {
  const fieldId = useId()
  const selectId = `${fieldId}-select`
  const hintId = buildBaseSelectHintId(fieldId)
  const errorId = buildBaseSelectErrorId(fieldId)

  const hasError = Boolean(error)
  const hasHint = Boolean(hint) && !hasError
  const isInteractiveDisabled = resolveBaseSelectIsInteractiveDisabled(
    disabled,
    readOnly,
  )
  const describedBy = resolveBaseSelectDescribedBy({
    errorId,
    hintId,
    hasError,
    hasHint,
  })
  const showFooter = hasError || hasHint
  const showPlaceholder = Boolean(placeholder)

  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    onChange?.(event.target.value)
  }

  return (
    <div
      className={joinClassNames(
        'base-select',
        resolveBaseSelectSizeClass(size),
        hasError && 'base-select--invalid',
        disabled && 'base-select--disabled',
        readOnly && 'base-select--readonly',
        className,
      )}
    >
      {label ? (
        <label htmlFor={selectId} className="base-select__label">
          <span className="base-select__label-text">{label}</span>
          {required ? (
            <span className="base-select__required" aria-hidden="true">
              *
            </span>
          ) : null}
        </label>
      ) : null}

      <select
        id={selectId}
        name={name}
        value={value ?? ''}
        required={required}
        disabled={isInteractiveDisabled}
        onChange={handleChange}
        aria-label={label ? undefined : ariaLabel}
        aria-invalid={hasError ? true : undefined}
        aria-describedby={describedBy}
        className="base-select__control"
      >
        {showPlaceholder ? (
          <option value="" disabled hidden>
            {placeholder}
          </option>
        ) : null}
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            disabled={option.disabled}
          >
            {option.label}
          </option>
        ))}
      </select>

      {showFooter ? (
        <div className="base-select__footer">
          {hasError ? (
            <p id={errorId} className="base-select__error" role="alert">
              <BaseSelectErrorIcon />
              <span>{error}</span>
            </p>
          ) : (
            <p id={hintId} className="base-select__hint">
              {hint}
            </p>
          )}
        </div>
      ) : null}
    </div>
  )
}
