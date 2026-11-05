import type { ButtonHTMLAttributes, ReactNode } from 'react'
import {
  type BaseButtonSize,
  type BaseButtonVariant,
} from '@/components/core/buttons/BaseButton'
import { BaseSpinner } from '@/components/core/spinner/BaseSpinner'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 09/07/2026
 * Author: Vitor Guimarães TI
 * Description: Icon-only button with the same variants and sizes as {@link BaseButton},
 * plus an isLoading busy state that shows a decorative {@link BaseSpinner}.
 * Requires {@link BaseIconButtonProps.ariaLabel} for accessibility.
 */

export type BaseIconButtonProps = {
  readonly children: ReactNode
  /** Accessible name; required because the control has no visible text. */
  readonly ariaLabel: string
  readonly variant?: BaseButtonVariant
  readonly size?: BaseButtonSize
  /** Busy state: sets `aria-busy`, disables interaction, shows spinner only. */
  readonly isLoading?: boolean
  readonly className?: string
  readonly onClick?: ButtonHTMLAttributes<HTMLButtonElement>['onClick']
  readonly type?: ButtonHTMLAttributes<HTMLButtonElement>['type']
  readonly disabled?: boolean
}

/**
 * Shared icon button abstraction used across navigation and feature toolbars.
 * Defaults to `secondary` so existing outlined chrome keeps its look.
 */
export function BaseIconButton({
  children,
  ariaLabel,
  variant = 'secondary',
  size = 'md',
  isLoading = false,
  className,
  onClick,
  type = 'button',
  disabled = false,
}: BaseIconButtonProps) {
  const isDisabled = disabled || isLoading
  const spinnerSize = size === 'lg' ? 'md' : 'sm'

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      aria-label={ariaLabel}
      aria-busy={isLoading || undefined}
      className={joinClassNames(
        'base-icon-button',
        `base-icon-button--${variant}`,
        `base-icon-button--${size}`,
        isLoading ? 'base-icon-button--loading' : undefined,
        className,
      )}
    >
      {isLoading ? <BaseSpinner size={spinnerSize} decorative /> : children}
    </button>
  )
}
