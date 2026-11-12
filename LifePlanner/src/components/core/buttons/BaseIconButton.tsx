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
  readonly variant?: BaseButtonVariant
  readonly size?: BaseButtonSize
  readonly type?: ButtonHTMLAttributes<HTMLButtonElement>['type']
  readonly ariaLabel: string
  readonly disabled?: boolean
  readonly isLoading?: boolean
  readonly children: ReactNode
  readonly onClick?: ButtonHTMLAttributes<HTMLButtonElement>['onClick']
  readonly className?: string
}

export function BaseIconButton({
  variant = 'secondary',
  size = 'md',
  type = 'button',
  ariaLabel,
  disabled = false,
  isLoading = false,
  children,
  onClick,
  className,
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
