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

export type BaseButtonVariant =
  | 'primary'
  | 'secondary'
  | 'ghost'
  | 'danger'
  | 'danger-ghost'
  | 'link'

export type BaseButtonSize = 'sm' | 'md' | 'lg'

export type BaseButtonProps = {
  readonly variant?: BaseButtonVariant
  readonly size?: BaseButtonSize
  readonly type?: ButtonHTMLAttributes<HTMLButtonElement>['type']
  readonly form?: string
  readonly disabled?: boolean
  readonly isLoading?: boolean
  readonly autoFocus?: boolean
  readonly children: ReactNode
  readonly onClick?: ButtonHTMLAttributes<HTMLButtonElement>['onClick']
  readonly className?: string
}

export function BaseButton({
  variant = 'primary',
  size = 'md',
  type = 'button',
  form,
  disabled = false,
  isLoading = false,
  autoFocus = false,
  children,
  onClick,
  className,
}: BaseButtonProps) {
  const isDisabled = disabled || isLoading
  const spinnerSize = size === 'lg' ? 'md' : 'sm'

  return (
    <button
      type={type}
      form={form}
      onClick={onClick}
      disabled={isDisabled}
      autoFocus={autoFocus ? true : undefined}
      data-modal-initial-focus={autoFocus ? '' : undefined}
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
