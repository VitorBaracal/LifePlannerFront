import { joinClassNames } from '@/shared/utils/components/core/joinClassNames'
import type { BaseSwitchProps } from '@/shared/types/app/components/core/switch/BaseSwitchTypes'

/**
 * Created at: 07/09/2026
 * Author: Vitor Guimarães TI
 * Description: Accessible boolean toggle switch for settings rows and forms.
 */
export function BaseSwitch({
  checked,
  onCheckedChange,
  disabled = false,
  className,
  id,
  'aria-label': ariaLabel,
}: BaseSwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      id={id}
      className={joinClassNames(
        'base-switch',
        checked && 'base-switch--checked',
        disabled && 'base-switch--disabled',
        className,
      )}
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={() => onCheckedChange(!checked)}
    >
      <span className="base-switch__thumb" aria-hidden="true" />
    </button>
  )
}
