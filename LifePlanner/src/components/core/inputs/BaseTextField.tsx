import type { InputHTMLAttributes, ReactNode } from 'react'
import { useId } from 'react'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import {
  buildBaseTextFieldCountId,
  buildBaseTextFieldErrorId,
  buildBaseTextFieldHintId,
  formatBaseTextFieldCount,
  resolveBaseTextFieldDescribedBy,
  resolveBaseTextFieldSizeClass,
} from '@/shared/utils/components/core/inputs/baseTextFieldHelpers'

/**
 * Created at: 09/07/2026
 * Author: Vitor Guimarães TI
 * Description: Reusable text input abstraction for forms and embedded search controls.
 */

export type BaseTextFieldVariant = 'default' | 'plain'

/**
 * Control sizes for {@link BaseTextField} (~32 / 36 / 40px height).
 */
export type BaseTextFieldSize = 'sm' | 'md' | 'lg'

export type BaseTextFieldProps = {
  readonly label?: string
  readonly ariaLabel?: string
  readonly variant?: BaseTextFieldVariant
  readonly size?: BaseTextFieldSize
  readonly className?: string
  readonly type?: InputHTMLAttributes<HTMLInputElement>['type']
  readonly name?: string
  readonly value?: string
  readonly placeholder?: string
  readonly autoComplete?: string
  readonly inputMode?: InputHTMLAttributes<HTMLInputElement>['inputMode']
  readonly autoCapitalize?: string
  readonly autoCorrect?: string
  readonly spellCheck?: boolean
  readonly enterKeyHint?: InputHTMLAttributes<HTMLInputElement>['enterKeyHint']
  readonly required?: boolean
  readonly disabled?: boolean
  readonly readOnly?: boolean
  readonly maxLength?: number
  /** When true and `maxLength` is set, shows a character count in the footer. */
  readonly showCount?: boolean
  /** Supporting text below the field; replaced by `error` when present. */
  readonly hint?: string
  readonly error?: string
  /** Optional leading affix inside the control chrome. */
  readonly prefix?: ReactNode
  /** Optional trailing affix inside the control chrome. */
  readonly suffix?: ReactNode
  readonly onChange?: InputHTMLAttributes<HTMLInputElement>['onChange']
}

function BaseTextFieldErrorIcon() {
  return (
    <svg
      className="base-text-field__error-icon"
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
 * Shared text field abstraction used across features and app shell controls.
 */
export function BaseTextField({
  label,
  ariaLabel,
  variant = 'default',
  size = 'md',
  className,
  type = 'text',
  name,
  value,
  placeholder,
  autoComplete,
  inputMode,
  autoCapitalize,
  autoCorrect,
  spellCheck,
  enterKeyHint,
  required = false,
  disabled = false,
  readOnly = false,
  maxLength,
  showCount = false,
  hint,
  error,
  prefix,
  suffix,
  onChange,
}: BaseTextFieldProps) {
  const fieldId = useId()
  const inputId = `${fieldId}-input`
  const hintId = buildBaseTextFieldHintId(fieldId)
  const errorId = buildBaseTextFieldErrorId(fieldId)
  const countId = buildBaseTextFieldCountId(fieldId)

  const hasError = Boolean(error)
  const hasHint = Boolean(hint) && !hasError
  const resolvedMaxLength =
    maxLength != null && maxLength >= 0 ? maxLength : undefined
  const hasCount = Boolean(showCount && resolvedMaxLength != null)
  const hasAffix = prefix != null || suffix != null
  const currentLength = value?.length ?? 0

  const describedBy = resolveBaseTextFieldDescribedBy({
    errorId,
    hintId,
    countId,
    hasError,
    hasHint,
    hasCount,
  })

  const inputClassName = joinClassNames(
    'base-text-field__input',
    `base-text-field__input--${variant}`,
    hasAffix && variant === 'default' && 'base-text-field__input--affixed',
  )

  const input = (
    <input
      id={inputId}
      type={type}
      name={name}
      value={value}
      placeholder={placeholder}
      autoComplete={autoComplete}
      inputMode={inputMode}
      autoCapitalize={autoCapitalize}
      autoCorrect={autoCorrect}
      spellCheck={spellCheck}
      enterKeyHint={enterKeyHint}
      required={required}
      disabled={disabled}
      readOnly={readOnly}
      maxLength={maxLength}
      onChange={onChange}
      aria-label={label ? undefined : ariaLabel}
      aria-invalid={hasError ? true : undefined}
      aria-describedby={describedBy}
      className={inputClassName}
    />
  )

  const control =
    hasAffix && variant === 'default' ? (
      <div
        className={joinClassNames(
          'base-text-field__control',
          'base-text-field__control--chrome',
          hasError && 'base-text-field__control--invalid',
          disabled && 'base-text-field__control--disabled',
          readOnly && 'base-text-field__control--readonly',
        )}
      >
        {prefix != null ? (
          <span className="base-text-field__affix base-text-field__affix--prefix">
            {prefix}
          </span>
        ) : null}
        {input}
        {suffix != null ? (
          <span className="base-text-field__affix base-text-field__affix--suffix">
            {suffix}
          </span>
        ) : null}
      </div>
    ) : (
      input
    )

  const showFooter = hasError || hasHint || hasCount

  return (
    <div
      className={joinClassNames(
        'base-text-field',
        resolveBaseTextFieldSizeClass(size),
        hasError && 'base-text-field--invalid',
        disabled && 'base-text-field--disabled',
        readOnly && 'base-text-field--readonly',
        className,
      )}
    >
      {label ? (
        <label htmlFor={inputId} className="base-text-field__label">
          <span className="base-text-field__label-text">{label}</span>
          {required ? (
            <span className="base-text-field__required" aria-hidden="true">
              *
            </span>
          ) : null}
        </label>
      ) : null}

      {control}

      {showFooter ? (
        <div className="base-text-field__footer">
          {hasError ? (
            <p id={errorId} className="base-text-field__error" role="alert">
              <BaseTextFieldErrorIcon />
              <span>{error}</span>
            </p>
          ) : hasHint ? (
            <p id={hintId} className="base-text-field__hint">
              {hint}
            </p>
          ) : (
            <span className="base-text-field__footer-spacer" />
          )}

          {hasCount && resolvedMaxLength != null ? (
            <span id={countId} className="base-text-field__count">
              {formatBaseTextFieldCount(currentLength, resolvedMaxLength)}
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
