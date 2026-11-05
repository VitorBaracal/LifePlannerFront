import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { BaseSpinner } from '@/components/core/spinner/BaseSpinner'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Description: Reusable base button with variants (primary, secondary, ghost, danger,
 * danger-ghost, link), sizes (sm | md | lg), and an isLoading busy state that shows
 * a decorative {@link BaseSpinner}.
 */

/**
 * Visual variants supported by {@link BaseButton}.
 */
export type BaseButtonVariant =
  | 'primary'
  | 'secondary'
  | 'ghost'
  | 'danger'
  | 'danger-ghost'
  | 'link'

/**
 * Control sizes for {@link BaseButton} (~32 / 36 / 40px height).
 */
export type BaseButtonSize = 'sm' | 'md' | 'lg'

export type BaseButtonProps = {
  readonly children: ReactNode
  readonly variant?: BaseButtonVariant
  readonly size?: BaseButtonSize
  /** Busy state: sets `aria-busy`, disables interaction, shows a decorative spinner. */
  readonly isLoading?: boolean
  readonly className?: string
  readonly onClick?: ButtonHTMLAttributes<HTMLButtonElement>['onClick']
  readonly type?: ButtonHTMLAttributes<HTMLButtonElement>['type']
  readonly form?: string
  readonly disabled?: boolean
}

/**
 * Shared button abstraction used across features and pages.
 */
export function BaseButton({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  className,
  onClick,
  type = 'button',
  form,
  disabled = false,
}: BaseButtonProps) {
  const isDisabled = disabled || isLoading
  const spinnerSize = size === 'lg' ? 'md' : 'sm'

  return (
    <button
      type={type}
      form={form}
      onClick={onClick}
      disabled={isDisabled}
      aria-busy={isLoading || undefined}
      className={joinClassNames(
        'base-button',
        `base-button--${variant}`,
        `base-button--${size}`,
        isLoading ? 'base-button--loading' : undefined,
        className,
      )}
    >
      {isLoading ? <BaseSpinner size={spinnerSize} decorative /> : null}
      {children}
    </button>
  )
}
