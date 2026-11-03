import { useId } from 'react'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import {
  buildBaseTextAreaCountId,
  buildBaseTextAreaErrorId,
  buildBaseTextAreaHintId,
  formatBaseTextAreaCount,
  resolveBaseTextAreaCountIsNearLimit,
  resolveBaseTextAreaDescribedBy,
  resolveBaseTextAreaSizeClass,
} from '@/shared/utils/components/core/inputs/baseTextAreaHelpers'
import type { BaseTextAreaProps } from '@/shared/types/app/components/core/inputs/BaseTextAreaTypes'

export type {
  BaseTextAreaProps,
  BaseTextAreaSize,
} from '@/shared/types/app/components/core/inputs/BaseTextAreaTypes'

/**
 * Created at: 03/11/2026
 * Author: Vitor Guimarães TI
 * Description: Multi-line text field with optional character count, matching {@link BaseTextField} chrome.
 */

function BaseTextAreaErrorIcon() {
  return (
    <svg
      className="base-text-area__error-icon"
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
 * Shared multi-line text area for forms, with optional footer hint/error and character count.
 */
export function BaseTextArea({
  label,
  ariaLabel,
  className,
  name,
  value,
  placeholder,
  required = false,
  disabled = false,
  readOnly = false,
  rows = 3,
  size = 'md',
  maxLength,
  showCount = false,
  hint,
  error,
  autoComplete,
  autoCapitalize,
  autoCorrect,
  spellCheck,
  onChange,
}: BaseTextAreaProps) {
  const fieldId = useId()
  const textareaId = `${fieldId}-textarea`
  const hintId = buildBaseTextAreaHintId(fieldId)
  const errorId = buildBaseTextAreaErrorId(fieldId)
  const countId = buildBaseTextAreaCountId(fieldId)

  const hasError = Boolean(error)
  const hasHint = Boolean(hint) && !hasError
  const resolvedMaxLength =
    maxLength != null && maxLength >= 0 ? maxLength : undefined
  const hasCount = Boolean(showCount && resolvedMaxLength != null)
  const currentLength = value?.length ?? 0
  const isCountNearLimit =
    hasCount &&
    resolvedMaxLength != null &&
    resolveBaseTextAreaCountIsNearLimit(currentLength, resolvedMaxLength)

  const describedBy = resolveBaseTextAreaDescribedBy({
    errorId,
    hintId,
    countId,
    hasError,
    hasHint,
    hasCount,
  })

  const showFooter = hasError || hasHint || hasCount

  return (
    <div
      className={joinClassNames(
        'base-text-area',
        resolveBaseTextAreaSizeClass(size),
        hasError && 'base-text-area--invalid',
        disabled && 'base-text-area--disabled',
        readOnly && 'base-text-area--readonly',
        className,
      )}
    >
      {label ? (
        <label htmlFor={textareaId} className="base-text-area__label">
          <span className="base-text-area__label-text">{label}</span>
          {required ? (
            <span className="base-text-area__required" aria-hidden="true">
              *
            </span>
          ) : null}
        </label>
      ) : null}

      <textarea
        id={textareaId}
        name={name}
        value={value}
        placeholder={placeholder}
        rows={rows}
        required={required}
        disabled={disabled}
        readOnly={readOnly}
        maxLength={maxLength}
        autoComplete={autoComplete}
        autoCapitalize={autoCapitalize}
        autoCorrect={autoCorrect}
        spellCheck={spellCheck}
        onChange={onChange}
        aria-label={label ? undefined : ariaLabel}
        aria-invalid={hasError ? true : undefined}
        aria-describedby={describedBy}
        className="base-text-area__control"
      />

      {showFooter ? (
        <div className="base-text-area__footer">
          {hasError ? (
            <p id={errorId} className="base-text-area__error" role="alert">
              <BaseTextAreaErrorIcon />
              <span>{error}</span>
            </p>
          ) : hasHint ? (
            <p id={hintId} className="base-text-area__hint">
              {hint}
            </p>
          ) : (
            <span className="base-text-area__footer-spacer" />
          )}

          {hasCount && resolvedMaxLength != null ? (
            <span
              id={countId}
              className={joinClassNames(
                'base-text-area__count',
                isCountNearLimit && 'base-text-area__count--near-limit',
              )}
              aria-live="polite"
            >
              {formatBaseTextAreaCount(currentLength, resolvedMaxLength)}
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
