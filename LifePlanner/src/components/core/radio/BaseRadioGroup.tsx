import { useId } from 'react'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import {
  resolveBaseRadioGroupName,
  resolveBaseRadioGroupUsesFieldset,
} from '@/shared/utils/components/core/radio/baseRadioGroupHelpers'
import { BaseRadioGroupContext } from '@/components/core/radio/BaseRadioGroupContext'
import type {
  BaseRadioGroupContextValue,
  BaseRadioGroupProps,
} from '@/shared/types/app/components/core/radio/BaseRadioGroupTypes'

/**
 * Created at: 03/11/2026
 * Author: Vitor Guimarães TI
 * Description: Controlled mutually exclusive radio group (fieldset+legend or radiogroup; LifePlanner.html `.fieldset` / `.choice-list`).
 */
export function BaseRadioGroup({
  value,
  onChange,
  name,
  legend,
  'aria-label': ariaLabel,
  disabled = false,
  className,
  children,
}: BaseRadioGroupProps) {
  const generatedName = useId()
  const resolvedName = resolveBaseRadioGroupName(name, generatedName)
  const usesFieldset = resolveBaseRadioGroupUsesFieldset(legend)

  const contextValue: BaseRadioGroupContextValue = {
    name: resolvedName,
    value,
    disabled,
    onChange,
  }

  const list = <div className="base-radio-group__list">{children}</div>

  const content = (
    <BaseRadioGroupContext.Provider value={contextValue}>{list}</BaseRadioGroupContext.Provider>
  )

  if (usesFieldset) {
    return (
      <fieldset
        className={joinClassNames('base-radio-group', 'base-radio-group--fieldset', className)}
        disabled={disabled}
      >
        <legend className="base-radio-group__legend">{legend}</legend>
        {content}
      </fieldset>
    )
  }

  return (
    <div
      className={joinClassNames('base-radio-group', className)}
      role="radiogroup"
      aria-label={ariaLabel}
      aria-disabled={disabled || undefined}
    >
      {content}
    </div>
  )
}
