import type { ButtonHTMLAttributes, ReactNode } from 'react'

/**
 * Created at: 09/07/2026
 * Author: Vitor Guimarães TI
 * Description: Reusable icon-only button abstraction for compact toolbar and action controls.
 */

export type BaseIconButtonProps = {
  readonly children: ReactNode
  readonly ariaLabel: string
  readonly className?: string
  readonly onClick?: ButtonHTMLAttributes<HTMLButtonElement>['onClick']
  readonly type?: ButtonHTMLAttributes<HTMLButtonElement>['type']
  readonly disabled?: boolean
}

/**
 * Joins CSS class names, skipping empty values.
 */
function joinClassNames(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(' ')
}

/**
 * Shared icon button abstraction used across navigation and feature toolbars.
 */
export function BaseIconButton({
  children,
  ariaLabel,
  className,
  onClick,
  type = 'button',
  disabled = false,
}: BaseIconButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={joinClassNames('base-icon-button', className)}
    >
      {children}
    </button>
  )
}
