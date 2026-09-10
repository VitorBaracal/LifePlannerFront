import { joinClassNames } from '@/shared/utils/components/core/joinClassNames'
import {
  toDateTimeLocalInputValue,
  toIsoDateTimeValue,
} from '@/shared/utils/components/core/inputs/dateTimeFieldHelpers'
import type { BaseDateTimeFieldProps } from '@/shared/types/app/components/core/inputs/BaseDateTimeFieldTypes'

/**
 * Created at: 10/09/2026
 * Author: Vitor Guimarães TI
 * Description: Datetime input control that stores ISO 8601 values while using a native datetime-local picker.
 */
export function BaseDateTimeField({
  label,
  ariaLabel,
  className,
  name,
  value = '',
  placeholder,
  required = false,
  disabled = false,
  onChange,
}: BaseDateTimeFieldProps) {
  const inputClassName = 'base-datetime-field__input'

  const input = (
    <input
      type="datetime-local"
      name={name}
      value={toDateTimeLocalInputValue(value)}
      placeholder={placeholder}
      required={required}
      disabled={disabled}
      aria-label={label ? undefined : ariaLabel}
      className={inputClassName}
      onChange={(event) => onChange?.(toIsoDateTimeValue(event.target.value))}
    />
  )

  return (
    <div className={joinClassNames('base-datetime-field', className)}>
      {label ? (
        <label className="base-datetime-field__label">
          <span className="base-datetime-field__label-text">{label}</span>
          {input}
        </label>
      ) : (
        input
      )}
    </div>
  )
}
