import { useId } from 'react'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import { resolveBaseSwitchIsRow } from '@/shared/utils/components/core/switch/baseSwitchHelpers'
import type { BaseSwitchProps } from '@/shared/types/app/components/core/switch/BaseSwitchTypes'

/**
 * Created at: 07/09/2026
 * Author: Vitor Guimarães TI
 * Description: Accessible boolean toggle aligned with LifePlanner.html switch / switch-row.
 */
export function BaseSwitch({
  checked,
  onCheckedChange,
  disabled = false,
  className,
  id,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  label,
  description,
  row,
}: BaseSwitchProps) {
  const generatedLabelId = useId()
  const descriptionId = useId()
  const isRow = resolveBaseSwitchIsRow(row, label, description)
  const hasText = label != null || description != null
  const labelId = hasText ? generatedLabelId : undefined

  const track = (
    <button
      type="button"
      role="switch"
      id={id}
      className={joinClassNames(
        'base-switch',
        checked && 'base-switch--checked',
        disabled && 'base-switch--disabled',
        !isRow && className,
      )}
      aria-checked={checked}
      aria-label={label == null ? ariaLabel : undefined}
      aria-labelledby={labelId ?? ariaLabelledBy}
      aria-describedby={description != null ? descriptionId : undefined}
      disabled={disabled}
      onClick={() => onCheckedChange(!checked)}
    >
      <span className="base-switch__thumb" aria-hidden="true" />
    </button>
  )

  if (!isRow) {
    return track
  }

  return (
    <div
      className={joinClassNames(
        'base-switch-row',
        disabled && 'base-switch-row--disabled',
        className,
      )}
    >
      {hasText ? (
        <span id={labelId} className="base-switch-row__text">
          {label != null ? <span className="base-switch-row__label">{label}</span> : null}
          {description != null ? (
            <small id={descriptionId} className="base-switch-row__description">
              {description}
            </small>
          ) : null}
        </span>
      ) : null}
      {track}
    </div>
  )
}
