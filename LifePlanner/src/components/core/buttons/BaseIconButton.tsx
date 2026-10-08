import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 09/07/2026
 * Author: Vitor Guimarães TI
 * Description: Outlined icon-only button for toolbars and compact actions (primary border chrome).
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
