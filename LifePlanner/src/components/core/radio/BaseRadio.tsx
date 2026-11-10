import { useId } from 'react'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import {
  resolveBaseRadioIsBare,
  resolveBaseRadioIsChecked,
  resolveBaseRadioIsDisabled,
  resolveBaseRadioName,
} from '@/shared/utils/components/core/radio/baseRadioHelpers'
import { useBaseRadioGroupContext } from '@/components/core/radio/BaseRadioGroupContext'
import type { BaseRadioProps } from '@/shared/types/app/components/core/radio/BaseRadioTypes'

/**
 * Created at: 03/11/2026
 * Author: Vitor Guimarães TI
 * Description: Accessible radio with label, optional description, and row/bare layouts (LifePlanner.html `.check` radio).
 */
export function BaseRadio({
  row = false,
  bare,
  name,
  id,
  'aria-label': ariaLabel,
  value,
  checked,
  disabled = false,
  label,
  description,
  onCheckedChange,
  className,
}: BaseRadioProps) {
  const descriptionId = useId()
  const group = useBaseRadioGroupContext()
  const isBare = resolveBaseRadioIsBare(bare, label, description)
  const isChecked = resolveBaseRadioIsChecked(value, checked, group?.value)
  const isDisabled = resolveBaseRadioIsDisabled(disabled, group?.disabled)
  const resolvedName = resolveBaseRadioName(name, group?.name)
  const hasText = label != null || description != null

  return (
    <label
      className={joinClassNames(
        'base-radio',
        row && 'base-radio--row',
        isBare && 'base-radio--bare',
        isChecked && 'base-radio--checked',
        isDisabled && 'base-radio--disabled',
        className,
      )}
    >
      <input
        id={id}
        type="radio"
        className="base-radio__input"
        name={resolvedName}
        value={value}
        checked={isChecked}
        disabled={isDisabled}
        aria-label={label == null ? ariaLabel : undefined}
        aria-describedby={description != null ? descriptionId : undefined}
        onChange={(event) => {
          if (!event.target.checked) {
            return
          }

          if (group != null) {
            group.onChange(value)
            return
          }

          onCheckedChange?.(true)
        }}
      />
      <span className="base-radio__control" aria-hidden="true" />
      {hasText ? (
        <span className="base-radio__text">
          {label != null ? <span className="base-radio__label">{label}</span> : null}
          {description != null ? (
            <small id={descriptionId} className="base-radio__description">
              {description}
            </small>
          ) : null}
        </span>
      ) : null}
    </label>
  )
}
