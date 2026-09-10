import type { ButtonHTMLAttributes, ReactNode } from 'react'

/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Description: Reusable base button component. Supports visual variants and optional className override for layout tweaks.
 */

/**
 * Visual variants supported by {@link BaseButton}.
 */
export type BaseButtonVariant = 'primary' | 'secondary'

export type BaseButtonProps = {
  readonly children: ReactNode
  readonly variant?: BaseButtonVariant
  readonly className?: string
  readonly onClick?: ButtonHTMLAttributes<HTMLButtonElement>['onClick']
  readonly type?: ButtonHTMLAttributes<HTMLButtonElement>['type']
  readonly form?: string
  readonly disabled?: boolean
}

/**
 * Joins CSS class names, skipping empty values.
 */
function joinClassNames(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(' ')
}

/**
 * Shared button abstraction used across features and pages.
 */
export function BaseButton({
  children,
  variant = 'primary',
  className,
  onClick,
  type = 'button',
  form,
  disabled = false,
}: BaseButtonProps) {
  return (
    <button
      type={type}
      form={form}
      onClick={onClick}
      disabled={disabled}
      className={joinClassNames(
        'base-button',
        `base-button--${variant}`,
        className,
      )}
    >
      {children}
    </button>
  )
}
