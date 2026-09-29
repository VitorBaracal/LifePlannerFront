import type { InputHTMLAttributes } from 'react'

/**
 * Created at: 09/07/2026
 * Author: Vitor Guimarães TI
 * Description: Reusable text input abstraction for forms and embedded search controls.
 */

export type BaseTextFieldVariant = 'default' | 'plain'

export type BaseTextFieldProps = {
  readonly label?: string
  readonly ariaLabel?: string
  readonly variant?: BaseTextFieldVariant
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
  readonly error?: string
  readonly onChange?: InputHTMLAttributes<HTMLInputElement>['onChange']
}

/**
 * Joins CSS class names, skipping empty values.
 */
function joinClassNames(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(' ')
}

/**
 * Shared text field abstraction used across features and app shell controls.
 */
export function BaseTextField({
  label,
  ariaLabel,
  variant = 'default',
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
  error,
  onChange,
}: BaseTextFieldProps) {
  const inputClassName = joinClassNames(
    'base-text-field__input',
    `base-text-field__input--${variant}`,
  )

  const input = (
    <input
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
      onChange={onChange}
      aria-label={label ? undefined : ariaLabel}
      aria-invalid={error ? true : undefined}
      className={inputClassName}
    />
  )

  return (
    <div className={joinClassNames('base-text-field', className)}>
      {label ? (
        <label className="base-text-field__label">
          <span className="base-text-field__label-text">{label}</span>
          {input}
        </label>
      ) : (
        input
      )}

      {error && (
        <p className="base-text-field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
