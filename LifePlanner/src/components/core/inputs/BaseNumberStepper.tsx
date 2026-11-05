import { useEffect, useId, useState, type ChangeEvent, type FocusEvent } from 'react'
import { Minus, Plus } from 'lucide-react'
import { BaseIconButton } from '@/components/core/buttons/BaseIconButton'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import {
  buildBaseNumberStepperErrorId,
  buildBaseNumberStepperHintId,
  commitBaseNumberStepperDraft,
  formatBaseNumberStepperValue,
  resolveBaseNumberStepperDescribedBy,
  resolveBaseNumberStepperDraftIsAllowed,
  resolveBaseNumberStepperSizeClass,
  stepBaseNumberStepperValue,
} from '@/shared/utils/components/core/inputs/baseNumberStepperHelpers'
import type { BaseNumberStepperProps } from '@/shared/types/app/components/core/inputs/BaseNumberStepperTypes'

export type {
  BaseNumberStepperProps,
  BaseNumberStepperSize,
} from '@/shared/types/app/components/core/inputs/BaseNumberStepperTypes'

/**
 * Created at: 04/11/2026
 * Author: Vitor Guimarães TI
 * Description: Numeric stepper field with decrement/increment icon buttons and centered input.
 */

function BaseNumberStepperErrorIcon() {
  return (
    <svg
      className="base-number-stepper__error-icon"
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
 * Shared number stepper for bounded integer/decimal counts (e.g. recurrence interval).
 */
export function BaseNumberStepper({
  label,
  ariaLabel,
  className,
  name,
  value,
  min,
  max,
  step = 1,
  placeholder,
  required = false,
  disabled = false,
  size = 'md',
  hint,
  error,
  onChange,
}: BaseNumberStepperProps) {
  const fieldId = useId()
  const inputId = `${fieldId}-input`
  const hintId = buildBaseNumberStepperHintId(fieldId)
  const errorId = buildBaseNumberStepperErrorId(fieldId)

  const [draft, setDraft] = useState(() => formatBaseNumberStepperValue(value))

  useEffect(() => {
    setDraft(formatBaseNumberStepperValue(value))
  }, [value])

  const hasError = Boolean(error)
  const hasHint = Boolean(hint) && !hasError
  const describedBy = resolveBaseNumberStepperDescribedBy({
    errorId,
    hintId,
    hasError,
    hasHint,
  })
  const showFooter = hasError || hasHint

  function handleDraftChange(event: ChangeEvent<HTMLInputElement>) {
    const nextDraft = event.target.value

    if (!resolveBaseNumberStepperDraftIsAllowed(nextDraft)) {
      return
    }

    setDraft(nextDraft)
  }

  function handleBlur(event: FocusEvent<HTMLInputElement>) {
    const raw = event.target.value

    if (raw.trim() === '' && value == null) {
      setDraft('')
      return
    }

    const next = commitBaseNumberStepperDraft(raw, min, max)
    setDraft(formatBaseNumberStepperValue(next))

    if (next !== value) {
      onChange(next)
    }
  }

  function handleStep(direction: 1 | -1) {
    if (disabled) {
      return
    }

    const next = stepBaseNumberStepperValue(value, direction, step, min, max)
    setDraft(formatBaseNumberStepperValue(next))
    onChange(next)
  }

  return (
    <div
      className={joinClassNames(
        'base-number-stepper',
        resolveBaseNumberStepperSizeClass(size),
        hasError && 'base-number-stepper--invalid',
        disabled && 'base-number-stepper--disabled',
        className,
      )}
    >
      {label ? (
        <label htmlFor={inputId} className="base-number-stepper__label">
          <span className="base-number-stepper__label-text">{label}</span>
          {required ? (
            <span className="base-number-stepper__required" aria-hidden="true">
              *
            </span>
          ) : null}
        </label>
      ) : null}

      <div className="base-number-stepper__stepper">
        <BaseIconButton
          type="button"
          variant="secondary"
          size={size}
          ariaLabel="Decrease"
          disabled={disabled}
          className={joinClassNames(
            'base-number-stepper__button',
            'base-number-stepper__button--decrement',
          )}
          onClick={() => handleStep(-1)}
        >
          <Minus aria-hidden="true" />
        </BaseIconButton>

        <input
          id={inputId}
          type="text"
          name={name}
          value={draft}
          placeholder={placeholder}
          inputMode="numeric"
          autoComplete="off"
          required={required}
          disabled={disabled}
          onChange={handleDraftChange}
          onBlur={handleBlur}
          aria-label={label ? undefined : ariaLabel}
          aria-invalid={hasError ? true : undefined}
          aria-describedby={describedBy}
          className="base-number-stepper__input"
        />

        <BaseIconButton
          type="button"
          variant="secondary"
          size={size}
          ariaLabel="Increase"
          disabled={disabled}
          className={joinClassNames(
            'base-number-stepper__button',
            'base-number-stepper__button--increment',
          )}
          onClick={() => handleStep(1)}
        >
          <Plus aria-hidden="true" />
        </BaseIconButton>
      </div>

      {showFooter ? (
        <div className="base-number-stepper__footer">
          {hasError ? (
            <p id={errorId} className="base-number-stepper__error" role="alert">
              <BaseNumberStepperErrorIcon />
              <span>{error}</span>
            </p>
          ) : (
            <p id={hintId} className="base-number-stepper__hint">
              {hint}
            </p>
          )}
        </div>
      ) : null}
    </div>
  )
}
